#!/usr/bin/env python3
import json
from http.server import BaseHTTPRequestHandler, HTTPServer

HOST = '0.0.0.0'
PORT = 8001

class Handler(BaseHTTPRequestHandler):
    def _set_json(self, code=200):
        self.send_response(code)
        self.send_header('Content-Type', 'application/json')
        self.end_headers()

    def do_GET(self):
        if self.path == '/' or self.path == '/health':
            self._set_json(200)
            self.wfile.write(json.dumps({'ok': True, 'service': 'ai_service_dev'}).encode())
            return
        self._set_json(404)
        self.wfile.write(json.dumps({'error':'not found'}).encode())

    def do_POST(self):
        length = int(self.headers.get('content-length', 0))
        body = self.rfile.read(length).decode() if length else ''
        try:
            data = json.loads(body) if body else {}
        except Exception:
            data = {}

        if self.path == '/sentiment':
            text = data.get('text','')
            # very simple heuristic
            polarity = 0.0
            if any(w in text.lower() for w in ['sad','depressed','anxious','tired','hopeless']):
                polarity = -0.6
            elif any(w in text.lower() for w in ['happy','good','better','grateful']):
                polarity = 0.6
            resp = {'ok': True, 'result': {'polarity': polarity, 'subjectivity': 0.5, 'label': 'negative' if polarity<0 else 'positive'}}
            self._set_json(200)
            self.wfile.write(json.dumps(resp).encode())
            return

        if self.path == '/predict':
            mh = data.get('mood_history', [])
            js = data.get('journal_sentiments', [])
            sleep = data.get('sleep_hours', 7)
            # simple scoring
            mood_score = 50
            if mh:
                mean = sum(mh)/len(mh)
                mood_score = (1 - (mean/4.0)) * 60
            sentiment_score = 20
            if js:
                mean_pol = sum(js)/len(js)
                sentiment_score = (1 - ((mean_pol + 1)/2.0)) * 30
            sleep_score = 0
            if sleep < 6:
                sleep_score = 20
            score = min(100, max(0, mood_score + sentiment_score + sleep_score))
            level = 'Low' if score < 30 else ('Moderate' if score < 60 else 'High')
            resp = {'ok': True, 'prediction': {'risk_score': round(score,1), 'risk_level': level}}
            self._set_json(200)
            self.wfile.write(json.dumps(resp).encode())
            return

        self._set_json(404)
        self.wfile.write(json.dumps({'error':'not found'}).encode())

if __name__ == '__main__':
    print(f'Starting AI dev server on {HOST}:{PORT}')
    server = HTTPServer((HOST, PORT), Handler)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print('Shutting down')
        server.shutdown()
