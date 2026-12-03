import json
import os
import unicodedata

FALLBACK_MESSAGE = "Lo siento, solo puedo responder preguntas relacionadas con la información oficial del proyecto."
SALUDOS = ("hola", "buenas", "buenos dias", "buenos días", "buenas tardes", "buenas noches", "hey")
RESPUESTA_SALUDO = "¡Hola! ¿En qué puedo ayudarte hoy con la información oficial del proyecto?"

def normalizar(texto):
    texto = texto.lower().replace("_", " ")
    return "".join(
        caracter
        for caracter in unicodedata.normalize("NFD", texto)
        if unicodedata.category(caracter) != "Mn"
    )

def cargar_base_conocimiento(ruta_archivo):
    if not os.path.exists(ruta_archivo):
        return {}
    with open(ruta_archivo, 'r', encoding='utf-8') as f:
        return json.load(f)

def responder_consulta(consulta, base_conocimiento):
    consulta_clean = normalizar(consulta).strip()

    if any(
        consulta_clean == normalizar(s) or consulta_clean.startswith(normalizar(s) + " ")
        for s in SALUDOS
    ):
        return RESPUESTA_SALUDO

    coincidencias = [
        (len(normalizar(clave)), respuesta)
        for clave, respuesta in base_conocimiento.items()
        if normalizar(clave) in consulta_clean
    ]
    if coincidencias:
        return max(coincidencias, key=lambda coincidencia: coincidencia[0])[1]

    return FALLBACK_MESSAGE

if __name__ == "__main__":
    datos = cargar_base_conocimiento("data/base_conocimiento.json")
    print("--- Chatbot MVP Inicializado (Escribe 'salir' para terminar) ---")
    while True:
        usuario = input("Usuario: ")
        if usuario.lower().strip() == "salir":
            break
        respuesta = responder_consulta(usuario, datos)
        print(f"Bot: {respuesta}")