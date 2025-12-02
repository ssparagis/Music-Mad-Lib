body {
    font-family: Arial, sans-serif;
    margin: 20px;
}

h1 {
    text-align: center;
    margin-bottom: 20px;
}

form {
    width: 400px;
    margin: 0 auto;
}

label {
    float: left;
    width: 8em;
    text-align: right;
    margin-bottom: 10px;
}

.inline {
    float: none;
    width: auto;
    margin-left: 5px;
}

input, select, textarea {
    margin-left: 10px;
    margin-bottom: 12px;
}

textarea {
    width: 250px;
    height: 80px;
}

#submitBtn {
    margin-left: 150px;
    padding: 5px 15px;
}

#resetBtn {
    padding: 5px 15px;
    margin-left: 10px;
}

/* Clear floats */
form::after {
    content: "";
    display: block;
    clear: both;
}
