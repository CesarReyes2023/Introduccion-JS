let num = 0;

function CLIKEAR() 
{

    let innterval = setInterval(() => {
        if(num <100) {

            document.getElementById("mainDiv").textContent =
        "NUMERO es: " + num;
        num++;}
    },10);

        }
        
