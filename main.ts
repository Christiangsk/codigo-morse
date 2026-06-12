input.onButtonPressed(Button.A, function () {
    radio.sendString("")
})
radio.onReceivedString(function (receivedString) {
    basic.showString(morse.encode(""))
})
basic.forever(function () {
    radio.setGroup(1)
})
