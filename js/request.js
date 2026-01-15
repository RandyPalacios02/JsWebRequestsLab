var data = [];
var xhr = new XMLHttpRequest();
var requestUrl = "https://fakestoreapi.com/products";

tbody = document.getElementById("tableBodyData");
btnRemove = document.getElementById("btnRemove");

btnRemove.addEventListener("click", function () {
    tbody.innerHTML = "";
});

// consumir api
function getData() {
    xhr.open("GET", requestUrl, true);

    xhr.onload = function () {
        data = JSON.parse(xhr.responseText);

        data.forEach(element => {
            console.log(element);
        });
    };

    xhr.send();
}

input = document.getElementById("searchInput");

btnSearch = document.getElementById("btnSearch");

btnSearch.addEventListener("click", function () {

    let filtered = data.filter(function (e) {
        return e.title.toLowerCase().includes(input.value.toLowerCase());
    });

    tbody.innerHTML = "";

    filtered.forEach(element => {
        tbody.append(genTr(element));
    });
});


