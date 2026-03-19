from textblob import TextBlob

def analyze_sentiment(text: str):
    """Return a simple sentiment analysis result using TextBlob polarity.

    polarity: -1 (negative) .. 1 (positive)
    subjectivity: 0..1
    """
    blob = TextBlob(text or "")
    polarity = round(blob.sentiment.polarity, 4)
    subjectivity = round(blob.sentiment.subjectivity, 4)
    # map to categories
    if polarity <= -0.4:
        label = 'negative'
    elif polarity <= 0.2:
        label = 'neutral'
    else:
        label = 'positive'
    return { 'polarity': polarity, 'subjectivity': subjectivity, 'label': label }
