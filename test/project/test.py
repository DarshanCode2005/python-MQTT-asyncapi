from client import TemperatureServiceClient
from random import randrange
import time

client = TemperatureServiceClient()

id_length = 8
min_value = 10 ** (id_length - 1)
max_value = 10 ** id_length - 1

for _ in range(3):
    random_id = randrange(min_value, max_value + 1)
    client.sendTemperatureDrop(random_id)
    print(f"Temperature drop detected {random_id} sent to temperature/dropped")
    client.sendTemperatureRise(random_id)
    print(f"Temperature rise detected {random_id} sent to temperature/risen")
    time.sleep(1)

print("Test finished successfully.")
