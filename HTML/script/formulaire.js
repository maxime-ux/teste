export default class formulaire{

    // définition du constructeur 

constructor(id) {
    this.id = id;
    this.formulairehtml = document.getElementById(this.id);
    this.formdata=new this.formdata(this.formulairehtml);
    this.aswers = new Array();
}
  
getdiv(id){

return document.getElementById(id).parentNode;

}
getElement(id){

return document.getElementById(id);
 }
//méthode permettant de masquer un élément sans animation

maskchamp(id) {
    this.getdiv(id).classlist.add('masque');
    this.getElement(id).required = false;
}
//  méthode permettant d'afficher le champ

showchamp(id){
    this.getdiv(id).classlist.remove('dispo');
    this.getdiv(id).classlist.add('app')
    this.getElement(id).required= true;
}
//méthode permettant de masquer le champ avec animation 

hidechamp(id) {
    this.getdiv(id).classlist.remov("app'");
    this.getdiv.classlist.add('disp');
    this.getElement(id).required=false;
}
//méthode pour savoir si un radio est sélectionné

isselected(id,value,action,otheraction) {
    this.formdata = new this.formdata(this.formdulairehtml);
    if(this.formdata.get(id)==value){
        action();
    }
}
 }