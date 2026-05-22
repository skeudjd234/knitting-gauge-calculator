const stitchGaugeInput = document.querySelector("#stitchGauge")
const rowGaugeInput = document.querySelector("#rowGauge")
const widthInput = document.querySelector("#width")
const heightInput = document.querySelector("#height")
const calculateButton = document.querySelector("#calculateButton")
const result = document.querySelector("#result")

calculateButton.onclick = function() {

    if (
        stitchGaugeInput.value === "" ||
        rowGaugeInput.value === "" ||
        widthInput.value === "" ||
        heightInput.value === ""
    ) {
        result.innerText = "모든 칸에 숫자를 입력해주세요."
        return
    }
    const stitchGauge = Number(stitchGaugeInput.value)
    const rowGauge = Number(rowGaugeInput.value)
    const width = Number(widthInput.value)
    const height = Number(heightInput.value)

    if (
        stitchGauge <= 0 ||
        rowGauge <= 0 ||
        width <= 0 ||
        height <= 0
    ) {
        result.innerText = "0보다 큰 숫자를 입력하세요."
        return
    }

    const stitchCount = stitchGauge * width / 10
    const rowCount = rowGauge * height / 10
    result.innerText = `필요한 코 수: ${Math.ceil(stitchCount)}코
필요한 단 수: ${Math.ceil(rowCount)}단`
}