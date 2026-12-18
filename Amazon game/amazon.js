

var order = {}



function validate() {
    var zip = parseInt(document.getElementById("zipInput").value);
    if (zip != 123) {
        alert("We cannot deliver outside of the 000 zip code. Please enter correct")
        return false;
    }

    function SubmitOrder() {
        order.width = document.getElementById("Box Width").value;
        order.tape = document.getElementById("Tape").value;


        var tape = document.getElementsByName("Tape")
        for (var i = 0; i < sauces.length; i++){
            if (tapes[i].checked) {
                order.tape = tapes[i].value;
                break;
            }
        }

      
        


        if (validate()) {
            alert("Order placed Succesfully!");
        }
    }

}
