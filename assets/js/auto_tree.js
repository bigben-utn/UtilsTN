class Node {
    constructor(texto, nivel, salto, id, parent) {
        this.texto = texto;
        this.nivel = nivel;
        this.salto = salto;
        this.id = id;
        this.setParent(parent);

        this.hijos      = [];
        this.longitud   = 0;
        this.distance   = 0;
        this.posReal    = {x:0, y:0};
        this.posLog     = {x:0, y:0};
    }

    setParent(parent) {
        if (parent != null) {
            this.parent = parent;
            this.parent.hijos.push(this);
        }
    }

    //Incrementa la longitud del padre según la longitud del nodo
    updateParent() {
        if (this.parent != null) {
            this.parent.longitud += this.longitud;
        }
    }
    // padre = new Node("Padre", 0, 0, 0, null);
    // hijo = new Node("Hijo", 1, 1, 0, padre);
    
    // padre.texto = "Nuevo Texto";
};

//Limitación: [input] no puede ser especial para RegExp
//Devuelve una lista de objetos, dichos objetos tienen una correspondencia unívoca con los nodos.
//Objeto: {texto, nivel, salto}
function parse(input, spechar) {
    let tokens = []

    let RE_niveles = new RegExp(`^${spechar}+`, "g");
    lines = input.split("\n");

    for (let i=0; i<lines.length; i++)
    {
        line = lines[i];

        nivel = 0;
        salto = 0;

        matches = line.match(RE_niveles);
        
        if (matches != null) {
            inicio = matches[0];
            nivel = Math.floor(inicio.length / spechar.length);

            line = line.slice(inicio.length);
        }

        matches = line.match(/@(\d+)$/);

        if (matches != null) {
            final = matches[1];
            salto = Number(final);

            line = line.slice(0, line.length - matches[0].length);
        }
        
        tokens.push({texto: line, nivel: nivel, salto: salto});
    }

    return tokens;
}

//Devuelve una matriz, cada fila representa un nivel del arbol, dicha fila está compuesta por los nodos correpondientes al nivel.
function buildTree(tokens) {
    let linaje  = [];
    let niveles = [];

    for (let i=0; i<tokens.length; i++)
    {
        let token = tokens[i];
        nodo = new Node(token.texto, token.nivel, token.salto, i, null);
        if (linaje.length > token.nivel) {
            linaje[token.nivel] = nodo;
            niveles[token.nivel].push(nodo);
        }
        else {
            linaje.push(nodo);
            niveles.push([nodo]);
        }

        if (token.nivel >= 1) {
            nodo.setParent(linaje[token.nivel - 1]);
        }
    }

    return niveles;
}

//Actualiza la longitud y distancia de todos los nodos.
function updateNodes(niveles) {
    //Recorrido ascendente
    for (let i=niveles.length; i>0; i--)
    {
        let nivel = niveles[i - 1];

        for (let j=0; j<nivel.length; j++) {
            let nodo = nivel[j];
            
            if (nodo.hijos.length == 0) {
                nodo.longitud++;
            }
            else {
                nodo.longitud += nodo.hijos.length - 1;
            }
            
            nodo.updateParent();
            nodo.distance = Math.floor(nodo.longitud / 2);
        }
    }
}

const input = document.getElementById("entrada").textContent;

let tokens  = parse(input, "    ");
let niveles = buildTree(tokens);
updateNodes(niveles);