class Node {
    constructor(texto, nivel, salto, id, parent) {
        this.texto = texto;
        this.nivel = nivel;
        this.salto = salto;
        this.id = id;

        if (parent != null) {
            this.setParent(parent);
        }

        this.hijos      = [];
        this.longitud   = 0;
        this.distance   = 0;
        this.posReal    = {x:0, y:0};
        this.posLog     = {x:0, y:0};
    }

    setParent(parent) {
        this.parent = parent;
        this.parent.hijos.push(this);
    }
};

padre = new Node("Padre", 0, 0, 0, null);
hijo = new Node("Hijo", 1, 1, 0, padre);

padre.texto = "Nuevo Texto";
console.log(padre.hijos[0].parent.texto);