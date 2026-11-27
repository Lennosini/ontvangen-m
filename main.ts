radio.onReceivedNumber(function (receivedNumber) {
    if (receivedNumber == 0) {
        basic.clearScreen()
        basic.showLeds(`
            . . . . .
            . # # # .
            . # . # .
            . # # # .
            . . . . .
            `)
    }
    if (receivedNumber == 1) {
        basic.clearScreen()
        basic.showLeds(`
            . . # . .
            . # . . .
            # # # # #
            . # . . .
            . . # . .
            `)
    }
    if (receivedNumber == 2) {
        basic.clearScreen()
        basic.showLeds(`
            . . # . .
            . . . # .
            # # # # #
            . . . # .
            . . # . .
            `)
    }
    if (receivedNumber == 3) {
        basic.clearScreen()
        basic.showLeds(`
            . . # . .
            . . # . .
            # . # . #
            . # # # .
            . . # . .
            `)
    }
    if (receivedNumber == 4) {
        basic.clearScreen()
        basic.showLeds(`
            . . # . .
            . # # # .
            # . # . #
            . . # . .
            . . # . .
            `)
    }
})
function links () {
    motor.MotorRun(motor.Motors.M1, motor.Dir.CW, speed)
}
let speed = 0
radio.setGroup(2)
speed = 300
basic.forever(function () {
	
})
