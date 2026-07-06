function verificar(){
    let qnt,total,opcao;
qnt=parseInt(document.getElementById("qnt").value);
opcao=parseInt(document.getElementById("opcao").value);

switch (opcao){
    case 1:
       total=18*qnt;
       resultado.innerHTML="O valor à pagar é R$"+total.toFixed(1);
       break;
       case 2:
       total=35*qnt;
       resultado.innerHTML="O valor à pagar é R$"+total.toFixed(2);
       break;
       case 3:
       total=8*qnt;
       resultado.innerHTML="O valor à pagar é R$"+total.toFixed(3);
       break;
       case 4:
       total=10*qnt;
       resultado.innerHTML="O valor à pagar é R$"+total.toFixed(4);
       break;
       default:
        alert("Opção Inválida");
       
}
}