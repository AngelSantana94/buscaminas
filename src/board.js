import { mezclar } from "./utils";
import { radar } from "./utils";

export class Board {
    constructor(rows, cols) {
    this.rows = rows;
    this.cols = cols;
    this.totalRowsCols = rows * cols;
    this.level = 1;
    this.openedCells = 0;
    this.targetCells = 0;
    this.index = 0;
    this.timerInterval = null;
    this.totalSeconds = 0;
    
    

    // Arrays   
    this.arrRowsCols = [];
    this.minesPosition = [];
    this.arrRowsColsRandom = [];
    this.newBoxes = [];
    this.rowsColsMinesPosition = [];

    this.gameStatus = "playing"; //(`playing`|`won`|`lost`|`pause`)
    this.board = document.querySelector("#board");
    this.board.addEventListener("click",(e)=> this.handleCels(e));
    this.board.addEventListener("contextmenu",(e)=> this.handleFlags(e));
    this.boardImg = document.querySelector("#board-img");
    this.title = document.querySelector("#title");
    this.bannerText = document.querySelector("#banner-text");

    
    this.statusButton = document.querySelector("#status-display");
    this.minutos = document.querySelector("#minutos");
    this.segundos = document.querySelector("#segundos");
    this.minesNumber = document.querySelector("#minas-number")

    this.exitButton = document.querySelector("#exit");
    this.exitButton.addEventListener("click",(e)=> this.exit(e))

    this.statusButton.addEventListener("click", () => {
        const estado = this.statusButton.textContent.toLowerCase();
        if (estado === "iniciar") {
            this.starGame();
        } else if (estado === "siguiente") {
            this.nextLevel();
        } else {
            this.resetLevel();
        }
    });

    //Audio
    const base = import.meta.env.BASE_URL;
    this.music = new Audio(`/sounds/background-music.mp3`);
    this.audioClick = new Audio(`${base}sounds/click.mp3`);
    this.audioBoom = new Audio(`${base}sounds/bomba.mp3`);
    this.aplausos = new Audio(`${base}sounds/aplausos.mp3`)
    
    //Le doy al play a los audios 
    this.music.loop = true;
    this.audioBoom.volume = 0.2;
    }
    
    //Método para Iniciar el juego
    starGame() {  
        
        //Cambios visuales
        this.title.style.display = "none";
        this.boardImg.style.display = "flex"; 
        this.exitButton.style.display = "flex";
        this.bannerText.style.display = "flex";
        
        // 3. Arrancar motor
        this.resetLevel();
    }
    
    //Método para iniciar contador
    iniciarTemporizador() {
        this.detenerTemporizador();
        this.totalSeconds = 0;
    
        this.timerInterval = setInterval(() => {
            this.totalSeconds++;
            
            let min = Math.floor(this.totalSeconds / 60);
            let seg = this.totalSeconds % 60;
    
            this.minutos.textContent = min.toString().padStart(2, "0");
            this.segundos.textContent = seg.toString().padStart(2, "0");
        }, 1000);
    }
    
    //Método para detener temporizador
    detenerTemporizador() {
        clearInterval(this.timerInterval);
    }

    

    //Mixeamos celdas
    mixCels() {
        for (let i = 0; i < this.totalRowsCols; i++) {
            this.arrRowsCols.push(i);
        }

        this.arrRowsColsRandom = mezclar(this.arrRowsCols);
    }

    //Dibujamos el tablero
    renderCels() {
        this.board.style.setProperty('--cols', this.cols);
        this.board.style.setProperty('--rows', this.rows);
        let minesCount = 0;
        let dificultad = 7;
        if (this.level === 2) dificultad = 6;
        if (this.level === 3) dificultad = 5;

        for (let i of this.arrRowsColsRandom) {
            let newBox = document.createElement("div");
            newBox.className = "caja";
            
            if (i % dificultad === 0) {
                newBox.dataset.tieneMina = "true";
                minesCount++;
            } else {
                newBox.dataset.tieneMina = "false";
            }
            newBox.dataset.estaAbierta = "false";
            newBox.dataset.tieneBandera = "false";
            newBox.dataset.minasCerca = "0";
            newBox.id = i;
            newBox.dataset.index = this.index;
            board.appendChild(newBox);
            this.index++;
        }
        this.targetCells = this.totalRowsCols - minesCount;

        this.minesNumber.textContent = minesCount.toString().padStart(2, "0");
        
    }

  //Obteniendo posicion de las minas
    getMinesPosition() {
        this.newBoxes = document.querySelectorAll(".caja");

        for (let i of this.newBoxes) {
            if (i.dataset.tieneMina === "true") {
                this.minesPosition.push(i.dataset.index);
            }
        }

        for (let p of this.minesPosition) {
            let row = Math.floor(p / this.cols);
            let col = p % this.cols;
            let posiciones = { fila: row, columna: col };
            this.rowsColsMinesPosition.push(posiciones);
        }
    }
    
    //Todo lo que tiene que ver con voltear las celdas del evento click
    handleCels(e) {
        this.audioClick.play();
        console.log(e)
        e.preventDefault();

        let minas = parseInt(e.target.dataset.minasCerca);
        const index = parseInt(e.target.dataset.index);

        if (this.gameStatus === "pause" || this.gameStatus ==="lost"||this.gameStatus ==="won") return;
        if (e.target.className !== "caja") return;
        if (e.target.className === "caja-bandera") return;
        console.log(e.target.dataset.tieneMina);

        //Controlamos si hay mina o no
        if (e.target.dataset.tieneMina === "true") {
            console.log("boom");
            this.newBoxes.forEach(element =>{
                if(element.dataset.tieneMina === "true"){
                    console.log(element)
                    element.className ="caja-mina"
                }
            })
            this.gameStatus = "lost";
            this.updateFlow();
            this.detenerTemporizador()
        } else {
            if(minas === 0){
                this.expandEmpyBoxes(index);
            } else{
                e.target.className = "caja-abierta";
                e.target.dataset.estaAbierta = "true";

                this.openedCells++;
                
                if (this.openedCells === this.targetCells) {
                    this.gameStatus = "won";
                    this.detenerTemporizador()
                }
                this.updateFlow();
            }
            
            
        }

        //Controlamos cuantas minas hay cerca
        
        if (e.target.dataset.tieneMina === "false") {
            e.target.classList.add("caja-abierta"); 
            
            if (minas > 0) {
                e.target.textContent = minas;
                const colores = {
                    1: "#45C5EE",
                    2: "#79BF8E",
                    3: "#F9BD5F",
                    4: "#B987E5"
                };
                e.target.style.color = colores[minas] || "#ffffff";
            } 
        }
    }
    
    //Recursividad
    expandEmpyBoxes(index){
        const minasCerca = parseInt(this.newBoxes[index].dataset.minasCerca);
        const estaAbierta = this.newBoxes[index].dataset.estaAbierta === "true";

        if (estaAbierta || this.newBoxes[index].dataset.tieneMina === "true") return;
        
        this.newBoxes[index].classList.add("caja-abierta");
        this.newBoxes[index].dataset.estaAbierta = "true";
        this.openedCells++;

        if (this.openedCells === this.targetCells) {
            this.gameStatus = "won";
        }
        this.updateFlow();

        if (minasCerca > 0) {
            this.newBoxes[index].textContent = minasCerca;
            const colores = { 1: "#45C5EE", 2: "#79BF8E", 3: "#F9BD5F", 4: "#B987E5" };
            this.newBoxes[index].style.color = colores[minasCerca];
            return; 
        }

        
        const fila = Math.floor(index / this.cols);
        const col = index % this.cols;
    
        for (let df = -1; df <= 1; df++) {
            for (let dc = -1; dc <= 1; dc++) {
                if (df === 0 && dc === 0) continue;
    
                const nFila = fila + df;
                const nCol = col + dc;
    
                if (nFila >= 0 && nFila < this.rows && nCol >= 0 && nCol < this.cols) {
                    const nIndex = (nFila * this.cols) + nCol;
                    this.expandEmpyBoxes(nIndex);
                }
            }
        }
        }
    

    //Evento de submenu 
    handleFlags(e){
        e.preventDefault()
        this.audioClick.play()
    
        if (this.gameStatus === "pause" || this.gameStatus ==="lost"||this.gameStatus ==="won") return;
    
        if(e.target.className === "caja-bandera"){
            e.target.className = "caja";
            e.target.dataset.tieneBandera = "false"
        }else{
            e.target.className = "caja-bandera";
            e.target.dataset.tieneBandera ="true";
        }
    }
    
    //Radar para ver donde están las minas
    applyRadar() {

        // 1. Obtenemos las referencias actualizadas de los DIVs
        this.newBoxes = document.querySelectorAll(".caja");
        console.log(this.newBoxes.length)
            
        // 2. Ejecutamos la función importada pasándole el "lienzo" y los datos
        radar(
            this.rowsColsMinesPosition, 
            this.rows, 
            this.cols, 
            this.newBoxes
        );      
    }
    
    //Reiniciar nivel
    resetLevel() {
        // Limpieza total de variables de control
        this.board.innerHTML = ""; 
        this.openedCells = 0;
        this.gameStatus = "playing";
        this.index = 0;
        this.arrRowsCols = [];
        this.minesPosition = [];
        this.rowsColsMinesPosition = [];
    
        // Rebovinar música
        if (this.music) {
            this.music.currentTime = 0; 
            this.music.play();
        }
    
        // Llamar a la lógica de generación
        this.mixCels();
        this.renderCels();
        this.getMinesPosition();
        this.applyRadar();
        this.iniciarTemporizador();
        this.updateFlow(); // Para que el botón diga "Reiniciar"
    }
    
    //Pasar de nivel
    nextLevel() {
        this.level++;
        if (this.level === 2) {
            this.rows = 8; this.cols = 8;
        } else if (this.level === 3) {
            this.rows = 10; this.cols = 10;
        }
        this.totalRowsCols = this.rows * this.cols;
        this.resetLevel();
    }
    
    //Controla el flujo del juego
    updateFlow() {
        const btn = document.querySelector("#status-display");
        const banner = document.querySelector("#banner-text");
    
        if (this.gameStatus === "lost") {
            banner.textContent = "Game Over!";
            this.music.pause();
            this.audioBoom.play();
            btn.textContent = "Reiniciar";
            btn.onclick = () => this.resetLevel();
        } 
        else if (this.gameStatus === "won") {
            if (this.level < 3) {
                banner.textContent = "¡NIVEL COMPLETADO!🎉";
                btn.textContent = "SIGUIENTE";
                this.music.pause();
                this.aplausos.play();
                btn.onclick = () => this.nextLevel();
            } else {
                banner.textContent = "¡VICTORIA 🏆 !";
                this.music.pause();
                this.aplausos.play();
                btn.textContent = "INICIO";
                btn.onclick = () => location.reload();
            }
        } else {
            banner.textContent = `NIVEL ${this.level}`;
            btn.textContent = "Reiniciar"; 
            btn.onclick = () => this.resetLevel();
        }
    }
    
    //Salir
    exit(){
        this.audioClick.play();
        this.music.pause();
        this.detenerTemporizador();

        this.title.style.display = "block";        
        this.boardImg.style.display = "none";
        this.bannerText.style.display = "none";
        this.exitButton.style.display = "none";
        this.statusButton.textContent = "Iniciar"
    }

    
}

