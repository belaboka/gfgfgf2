class Calculator{
    a;
    b;
    oper;
    constructor(pA, pB, pOper){
        this.a = pA
        this.b = pB
        this.oper = pOper
    }
    
    sum(){
        return this.a + this.b
    }

    result(){
        if (this.oper = '+'){
            return this.sum()
        }
    }
}

let button = document.querySelector('butoon')
button.addEventListener('click', () => {
    const calc = new Calculator(document.querySelectorAll('input')[0].value,
     document.querySelectorAll('input')[1].value, document.querySelector('select').value)

    document.querySelector('span').innerHTML = calc.result
})