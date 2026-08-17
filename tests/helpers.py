import time
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC


def nombre_unico(prefijo):
    return f"{prefijo} {int(time.time() * 1000)}"


def registrar_profesional(driver, nombre):
    espera = WebDriverWait(driver, 10)

    espera.until(
        EC.element_to_be_clickable(
            (By.ID, "btnAgregarPrincipal")
        )
    ).click()

    espera.until(
        EC.visibility_of_element_located(
            (By.ID, "nombre")
        )
    )

    driver.find_element(
        By.ID, "nombre"
    ).send_keys(nombre)

    driver.find_element(
        By.ID, "telefono"
    ).send_keys("8095559999")

    driver.find_element(
        By.ID, "correo"
    ).send_keys(
        f"{int(time.time() * 1000)}@servicasa.com"
    )

    driver.find_element(
        By.ID, "servicio"
    ).send_keys("Plomeria")

    driver.find_element(
        By.ID, "empresa"
    ).send_keys("ServiCasa Test")

    driver.find_element(
        By.ID, "zona"
    ).send_keys("Santo Domingo Este")

    driver.find_element(
        By.ID, "notas"
    ).send_keys("Prueba automatizada")

    driver.find_element(
        By.ID, "btnGuardar"
    ).click()

    espera.until(
        EC.text_to_be_present_in_element(
            (By.ID, "listaServicios"),
            nombre
        )
    )


def buscar_fila(driver, nombre):
    return driver.find_element(
        By.XPATH,
        f"//div[contains(@class,'fila-profesional')][contains(.,'{nombre}')]"
    )