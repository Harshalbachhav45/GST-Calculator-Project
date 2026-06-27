function addGST(){

    let amount = parseFloat(document.getElementById("amount").value);
    let gst = parseFloat(document.getElementById("gst").value);

    if(isNaN(amount) || amount<=0){
        alert("Please Enter Valid Amount");
        return;
    }

    let gstAmount = amount * gst / 100;
    let total = amount + gstAmount;

    document.getElementById("gstAmount").innerHTML = gstAmount.toFixed(2);
    document.getElementById("totalAmount").innerHTML = total.toFixed(2);

}

function removeGST(){

    let total = parseFloat(document.getElementById("amount").value);
    let gst = parseFloat(document.getElementById("gst").value);

    if(isNaN(total) || total<=0){
        alert("Please Enter Valid Amount");
        return;
    }

    let original = total / (1 + gst/100);
    let gstAmount = total - original;

    document.getElementById("gstAmount").innerHTML = gstAmount.toFixed(2);
    document.getElementById("totalAmount").innerHTML = original.toFixed(2);

}

function clearData(){

    document.getElementById("amount").value="";
    document.getElementById("gst").value="18";

    document.getElementById("gstAmount").innerHTML="0.00";
    document.getElementById("totalAmount").innerHTML="0.00";

}