const shoe = document.getElementById("shoe");
const cost = document.getElementById("cost");
const total = document.getElementById("total");

let price = 499;
let quantity = 1;

function updateTotal(){
    total.innerText =
    "Total : $" + (price * quantity);
}

function changeImage(src){

    shoe.style.opacity = 0;

    setTimeout(()=>{

        shoe.src = src;

        shoe.style.opacity = 1;

    },200);
}

document.getElementById("pink").addEventListener("change",()=>{

    changeImage("pink.jpg");

    price = 499;

    cost.innerText = "$499";

    updateTotal();
});

document.getElementById("green").addEventListener("change",()=>{

    changeImage("green.jpg");

    price = 399;

    cost.innerText = "$399";

    updateTotal();
});

document.getElementById("blue").addEventListener("change",()=>{

    changeImage("black.jpg");

    price = 599;

    cost.innerText = "$599";

    updateTotal();
});

const sizes =document.querySelectorAll(".shoe-size");

sizes.forEach(btn=>{

    btn.addEventListener("click",()=>{

        sizes.forEach(b=>{
            b.classList.remove("active");
        });

        btn.classList.add("active");

        document.getElementById(
            "selected-size"
        ).innerText =
        "Selected Size : " +
        btn.innerText;
    });

});

document.getElementById("pl").onclick = ()=>{

    quantity++;

    document.getElementById("co").innerText = quantity;

    updateTotal();
};

document.getElementById("min").onclick = ()=>{

    if(quantity > 1){

        quantity--;

        document.getElementById("co").innerText = quantity;

        updateTotal();
    }
};

const heart =document.getElementById("heart");

heart.onclick = ()=>{

    if(heart.innerText==="🤍"){

        heart.innerText="❤️";

    }else{

        heart.innerText="🤍";
    }
};

let count =Number(localStorage.getItem("cart"))|| 0;

document.getElementById("nu").innerText = count;

function btn(){

    count++;

    document.getElementById("nu").innerText = count;

    localStorage.setItem(
        "cart",
        count
    );

    document.getElementById("msg").innerText =" Added To Cart";

    setTimeout(()=>{

        document.getElementById("msg")
        .innerText = "";

    },2000);
}

updateTotal();