from django.shortcuts import render
from django.views.decorators.csrf import csrf_exempt
import json
from django.http import JsonResponse
import requests
from django.conf import settings



def index(request):
    return render(request, 'index.html')


@csrf_exempt
def cta_view(request):
    if request.method != 'POST':
        return JsonResponse({'error': 'invalid method'}, status=405)

    data = json.loads(request.body)
    message = format_cta_message(data)
    res=send_to_telegram(message)
    print('CTA FORM DATA:', data)
    
    return JsonResponse({'status': 'ok'})





def format_cta_message(data):
    return f"""
<b>📩 Новая заявка</b>

<b>Имя:</b> {data['name']}
<b>Email:</b> {data['email']}

<b>Услуга:</b> {data['serviceType']}
<b>Цель:</b> {data['projectGoal']}
<b>Масштаб:</b> {data['scale']}
<b>Бюджет:</b> {data['budget']}
<b>Срок:</b> {data['timeline']}

<b>💰 Цена:</b> {data['priceMin']} – {data['priceMax']}
<b>⏱️ Срок:</b> {data['minWeeks']} – {data['maxWeeks']} недель

<b>🌍 Язык:</b> {data['language']}
"""

def send_to_telegram(message: str):
    url = f"https://api.telegram.org/bot{settings.TELEGRAM_BOT_TOKEN}/sendMessage"
    payload = {
        "chat_id": settings.TELEGRAM_CHAT_ID,
        "text": message,
        "parse_mode": "HTML"
    }
    res=requests.post(url, json=payload, timeout=5)
    return res