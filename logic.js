var selected = [];
var index = 0;
var score = 0;
function startQuiz(){
    var temp = [];
    for(var i = 0; i < allQuestions.length; i++){
        temp.push(allQuestions[i]);
    }
    for(var i = 0; i < temp.length; i++){
        var j = Math.floor(Math.random() * temp.length);
        var swap = temp[i];
        temp[i] = temp[j];
        temp[j] = swap;
    }
    for(var i = 0; i < 15; i++){
        selected.push(temp[i]);
    }
    showQ();
}
function showQ(){
    document.getElementById("qnum").innerText = "Question " + (index + 1) + " of 15";
    document.getElementById("question").innerText = selected[index].q;
    var box = "";
    for(var i = 0; i < 4; i++){
        var optionText = selected[index].o[i];
        optionText = optionText.replace(/</g, "&lt;");
        optionText = optionText.replace(/>/g, "&gt;");
        box = box + "<label style='display:block;padding:10px;border:1px solid gray;margin:5px;cursor:pointer;'>";
        box = box + "<input name='opt' type='radio' value='" + i + "'>";
        box = box + " " + optionText;
        box = box + "</label>";
    }
    document.getElementById("options").innerHTML = box;
    if(index == 14){
        document.getElementById("nextBtn").innerText = "Submit Quiz";
    }else{
        document.getElementById("nextBtn").innerText = "Next";
    }
}
function nextQ(){
    var pick = document.querySelector("input[name='opt']:checked");
    if(pick){
        var answer = parseInt(pick.value);
        if(answer == selected[index].a){
            score = score + 1;
        }
    }
    index = index + 1;
    if(index < 15){
        showQ();
    }else{
        window.location.href = "score.html?score=" + score;
    }
}