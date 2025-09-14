type Callback = () => void
function delayedCallback(callback: Callback, delay: number): void {
    setTimeout(callback, delay)
}
function sayHello(): void {
    console.log("Xin chào! Hàm callback đã được gọi sau delay.")
}
delayedCallback(sayHello, 2000)
