import random

def predict_eta(items_count):
    base_time = 5
    return base_time + items_count * random.randint(2,4)
