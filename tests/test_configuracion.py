import time
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait


def test_cambiar_nombre_usuario(driver):
    espera = WebDriverWait(driver, 10)

    nuevo_nombre = f"Fenndy Test {int(time.time())}"

    driver.find_element(
        By.ID,
        "menuConfiguracion"
    ).click()

    campo = driver.find_element(
        By.ID,
        "configNombre"
    )

    campo.clear()
    campo.send_keys(nuevo_nombre)

    driver.find_element(
        By.ID,
        "guardarConfiguracion"
    ).click()

    espera.until(
        lambda navegador:
        navegador.switch_to.alert
    ).accept()

    nombre_mostrado = driver.find_element(
        By.ID,
        "nombreSuperior"
    ).text

    assert nuevo_nombre == nombre_mostrado

    campo = driver.find_element(
        By.ID,
        "configNombre"
    )

    campo.clear()
    campo.send_keys("Usuario")

    driver.find_element(
        By.ID,
        "guardarConfiguracion"
    ).click()

    espera.until(
        lambda navegador:
        navegador.switch_to.alert
    ).accept()