var arr = [
    {
        team:'CSK',
        primary:'yellow',
        secondary:'green'
    },
    {
        team:'RCB',
        primary:'red',
        secondary:'black'
    },
    {
        team:'MI',
        primary:'blue',
        secondary:'gold'
    },
    {
        team:'KKR',
        primary:'purple',
        secondary:'gold'
    },
    {
        team:'SRH',
        primary:'Red',
        secondary:'black'
    },
    {
        team:'RR',
        primary:'Pink',
        secondary:'Blue'
    },
    {
        team:'PBKS',
        primary:'Red',
        secondary:'Gold'
    },
    {
        team:'LSG',
        primary:'Blue',
        secondary:'Orange'
    },
    {
        team:'GT',
        primary:'Purple',
        secondary:'black'
    },
    {
        team:'DC',
        primary:'Blue',
        secondary:'Red'
    }
]

var btn = document.querySelector('button')
var h1 = document.querySelector('h1')

btn.addEventListener('click',function(){
    var num = Math.floor(Math.random()*arr.length)

    var winner = arr[num]

    h1.innerHTML = winner.team
    h1.style.backgroundColor = winner.primary
    h1.style.color = winner.secondary
})