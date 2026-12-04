function validate() {
    var zip = parseInt(document.getElementById("zipInput").value);
    if (zip != 123) {
        alert("We cannot deliver outside of the 000 zip code. Please enter correct")
        return false;
    }

    function SubmitOrder() {
        if (validate()) {
            alert("Order placed Succesfully!");
        }
    }

}
