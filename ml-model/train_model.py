import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
import joblib

# Sample dataset with better phishing patterns
data = {
    "has_ip": [1, 0, 0, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1],
    "has_at_symbol": [1, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0],
    "url_length": [75, 20, 85, 15, 90, 35, 60, 120, 25, 95, 18, 22, 110, 30, 80],
    "is_phishing": [1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1]
}

df = pd.DataFrame(data)
X = df.drop(columns=["is_phishing"])
y = df["is_phishing"]

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

model = RandomForestClassifier()
model.fit(X_train, y_train)

joblib.dump(model, "phishing_model.pkl")
print("Model trained and saved as phishing_model.pkl")
