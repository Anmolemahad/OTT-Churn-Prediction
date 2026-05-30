import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
import pickle

data = pd.read_csv("dataset.csv")

data = data.drop(columns=["customer_id"])

y = data["churned"]
X = data.drop(columns=["churned"])

X = pd.get_dummies(X)

feature_columns = X.columns

X_train,X_test,y_train,y_test = train_test_split(X,y,test_size=0.2)

model = RandomForestClassifier()
model.fit(X_train,y_train)

pickle.dump((model,feature_columns),open("churn_model.pkl","wb"))

print("Model trained successfully")
