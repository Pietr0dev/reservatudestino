import os
import json
import re
from http.server import BaseHTTPRequestHandler
import google.generativeai as genai

# Configurar la API key de Google Gemini
GEMINI_API_KEY = os.environ.get('GEMINI_API_KEY')
if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)

class handler(BaseHTTPRequestHandler):
    def do_POST(self):
        """Maneja las solicitudes POST"""
        
        # Permitir CORS
        if self.path == '/api/chat':
            # Leer el body de la request
            content_length = int(self.headers.get('Content-Length', 0))
            body = self.rfile.read(content_length).decode('utf-8')
            
            try:
                data = json.loads(body)
            except json.JSONDecodeError:
                self.send_response(400)
                self.send_header('Content-Type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({'error': 'Invalid JSON'}).encode())
                return
            
            user_message = data.get('message', '')
            hotel_data = data.get('hotelData', [])
            conversation_history = data.get('conversationHistory', [])
            
            try:
                # Llamar a Gemini
                response_text, suggested_hotels = get_chat_response(
                    user_message, hotel_data, conversation_history
                )
                
                self.send_response(200)
                self.send_header('Content-Type', 'application/json')
                self.send_header('Access-Control-Allow-Origin', '*')
                self.end_headers()
                
                response_body = {
                    'response': response_text,
                    'suggestedHotels': suggested_hotels
                }
                
                self.wfile.write(json.dumps(response_body).encode())
                
            except Exception as e:
                print(f"Error: {str(e)}")
                self.send_response(500)
                self.send_header('Content-Type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({'error': str(e)}).encode())
        else:
            self.send_response(404)
            self.end_headers()
    
    def do_OPTIONS(self):
        """Maneja requests OPTIONS para CORS"""
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()


def get_chat_response(user_message, hotel_data, conversation_history):
    """
    Llama a Google Gemini para procesar el mensaje del usuario
    y devuelve la respuesta + hoteles sugeridos
    """
    
    # Construir el prompt para Gemini
    hotels_json = json.dumps(hotel_data, ensure_ascii=False, indent=2)
    
    # Historial de conversación formateado
    history_text = "\n".join([
        f"Usuario: {msg['content']}" if msg['role'] == 'user' else f"Asistente: {msg['content']}"
        for msg in conversation_history[-4:]  # Últimos 4 mensajes
    ])
    
    system_prompt = f"""Eres un asistente virtual experto en ayudar a los usuarios a encontrar el hotel perfecto.
Tu propósito es:
1. Escuchar los requerimientos del usuario (ubicación, presupuesto, servicios, etc.)
2. Recomendar de manera cálida y conversacional los hoteles más apropiados basándote en sus criterios
3. Proporcionar información útil sobre los hoteles

Base de datos de hoteles disponibles:
{hotels_json}

Historial de conversación:
{history_text if history_text else "(Sin mensaje anterior)"}

Instrucciones importantes:
- Responde SIEMPRE en Español
- Sé amable, conversacional y útil
- Cuando detectes que el usuario busca un hotel, IDENTIFICA Y LISTA LOS HOTELES más adecuados
- Si el usuario pregunta por filtros específicos (destino, presupuesto, servicios), sugiere los mejores 1-3 hoteles
- Al final de tu respuesta, SIEMPRE agrega esta línea con los hoteles sugeridos:
  HOTELES_SUGERIDOS: [{{id1}}, {{id2}}, {{id3}}]
  (Solo incluye números de ID de hoteles que realmente coincidan con la búsqueda)
- Si no hay hoteles que coincidan, escribe: HOTELES_SUGERIDOS: []
- Nunca dejes vacía la recomendación sin un ID válido si encuentras hoteles relevantes
- Si el usuario solo pregunta algo general sin buscar hotel, puedes responder sin incluir hoteles sugeridos"""

    try:
        model = genai.GenerativeModel('gemini-1.5-flash')
        
        response = model.generate_content(
            f"{system_prompt}\n\nMensaje actual del usuario: {user_message}",
            generation_config=genai.types.GenerationConfig(
                temperature=0.7,
                top_p=0.8,
                top_k=40,
                max_output_tokens=500
            )
        )
        
        full_response = response.text
        
        # Extraer hoteles sugeridos del formato HOTELES_SUGERIDOS: [id1, id2, ...]
        suggested_hotel_ids = []
        pattern = r'HOTELES_SUGERIDOS:\s*\[([^\]]*)\]'
        match = re.search(pattern, full_response)
        
        if match:
            ids_string = match.group(1).strip()
            if ids_string:
                # Parsear los IDs
                suggested_hotel_ids = [
                    int(id_str.strip()) 
                    for id_str in ids_string.split(',') 
                    if id_str.strip().isdigit()
                ]
            
            # Remover la línea de HOTELES_SUGERIDOS de la respuesta visible
            full_response = re.sub(pattern, '', full_response).strip()
        
        # Obtener los objetos completos de los hoteles sugeridos
        suggested_hotels = [
            hotel for hotel in hotel_data 
            if hotel.get('id') in suggested_hotel_ids
        ]
        
        return full_response, suggested_hotels
        
    except Exception as e:
        # Si hay error con Gemini, devolver un fallback
        print(f"Error llamando a Gemini: {str(e)}")
        
        fallback_response = (
            "Disculpa, momentáneamente no puedo procesar tu consulta. "
            "Por favor, intenta describir mejor qué tipo de hotel buscas "
            "(destino, presupuesto, servicios) y te ayudaré."
        )
        
        return fallback_response, []
