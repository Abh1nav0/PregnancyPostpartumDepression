import numpy as np

def risk_from_inputs(mood_history, journal_sentiments, sleep_hours=7):
    """
    Simple rule-based risk predictor.

    Inputs:
    - mood_history: list of numeric scores (0-4) where lower is worse
    - journal_sentiments: list of sentiment polarity floats (-1..1)
    - sleep_hours: average sleep

    Output: dict with risk_score (0-100), risk_level
    """
    mh = np.array(mood_history) if mood_history else np.array([])
    js = np.array(journal_sentiments) if journal_sentiments else np.array([])

    mood_component = 50
    if mh.size:
        # assume score 0..4 where 0 worst -> invert
        mean = np.mean(mh)
        mood_component = (1 - (mean / 4.0)) * 60

    sentiment_component = 20
    if js.size:
        # polarity -1..1 -> map to 0..1 negative weight
        mean_pol = np.mean(js)
        sentiment_component = (1 - ((mean_pol + 1) / 2.0)) * 30

    sleep_component = 0
    if sleep_hours < 6:
        sleep_component = 20
    elif sleep_hours < 7:
        sleep_component = 10

    score = float(min(100, max(0, mood_component + sentiment_component + sleep_component)))

    if score >= 60:
        level = 'High'
    elif score >= 30:
        level = 'Moderate'
    else:
        level = 'Low'

    return { 'risk_score': round(score,1), 'risk_level': level, 'components': { 'mood': round(mood_component,1), 'sentiment': round(sentiment_component,1), 'sleep': sleep_component } }
