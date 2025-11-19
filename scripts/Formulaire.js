export default class Formulaire {
    // definitionn de constructeur
    constructor(id) {
        this.id = id;
        this.FormulaireHtml = document.getElementById(this.id);
        this.FormData = new FormData(this.FormulaireHtml);
        this.answers = new Array();

    }

    // methode pour recuperer le parent d'un element
    getDiv(id) {
        return document.getElementById(id).parentNode;

    }

    // methode pour recuperer un element
    getElement(id) {
        return document.getElementById(id);
    }

    // methode permettant de masquer un element sans animation 
    MaskChamp(id) {
        this.getDiv(id).classList.add("masque");
        this.getElement(id).required = false;
    }

    // methode permettant d'afficher un element
    ShowChamp(id) {
        this.getDiv(id).classList.remove("disp");
        this.getDiv(id).classList.add("app");
        this.getElement(id).required = true;
    }

    HideChamp(id) {
        this.getDiv(id).classList.remove("app");
        this.getDiv(id).classList.add("disp");
        this.getElement(id).required = false;
    }


}