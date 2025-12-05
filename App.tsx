import React, { useState, useRef, useEffect } from "react";
import {
  StyleSheet,
  View,
  Text,
  Modal,
  Pressable,
  PanResponder,
  Alert,
  SafeAreaView,
  StatusBar,
  Dimensions,
  ScrollView,
  Animated,
  Image,
} from "react-native";

interface CellPosition {
  r: number;
  c: number;
}

interface WordInfo {
  word: string;
  found: boolean;
  positions: CellPosition[];
}

const SelectionDirection = {
  UNDEFINED: 0,
  HORIZONTAL: 1,
  VERTICAL: 2,
  DIAGONAL: 3,
};

const THEME = {
  background: "#2E0249", 
  cardBg: "#570A57",
  primaryBtn: "#F806CC",
  primaryBtnShadow: "#A9048B",
  secondaryBtn: "#A91079", 
  secondaryBtnShadow: "#5E0843",
  text: "#FFFFFF",
  accent: "#FFD700", 
  cellDefault: "#F0E6EF",
  cellSelected: "#FF0099",
  cellFound: "#00E676",
  border: "#000000",
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.background,
  },
  mainContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  splashOverlay: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: THEME.background,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
  },
  splashContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{scale: 1.2}],
  },
  logoBlock: {
    backgroundColor: THEME.cardBg,
    padding: 30,
    borderRadius: 20,
    borderWidth: 4,
    borderColor: '#000',
    alignItems: 'center',
    borderBottomWidth: 10,
    marginBottom: 30,
  },
  logoText: {
    fontSize: 50,
    fontWeight: '900',
    color: '#FFF',
    textShadowColor: '#000',
    textShadowOffset: {width: 4, height: 4},
    textShadowRadius: 0,
    letterSpacing: 2,
  },
  logoIcon: {
    fontSize: 60,
    marginTop: 10,
  },
  loadingText: {
      color: THEME.accent,
      fontWeight: 'bold',
      fontSize: 20,
      marginTop: 20,
  },
  headerBox: {
    marginBottom: 40,
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)',
    padding: 20,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  logoContainer: {
    alignItems: 'center',
  },
  titleMain: { 
    fontSize: 48, 
    fontWeight: "900", 
    color: THEME.text, 
    textAlign: 'center',
    textShadowColor: '#000',
    textShadowOffset: {width: 3, height: 3},
    textShadowRadius: 0,
  },
  subtitle: { 
    fontSize: 18, 
    color: '#DDD', 
    marginTop: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },
  buttonContainer: {
    width: '100%',
    maxWidth: 320,
    gap: 20,
  },
  btnPrimary: { 
    backgroundColor: THEME.primaryBtn, 
    borderRadius: 12, 
    borderWidth: 3,
    borderColor: '#000',
    borderBottomWidth: 8, 
    marginBottom: 5,
  },
  btnSecondary: { 
    backgroundColor: THEME.secondaryBtn, 
    borderRadius: 12, 
    borderWidth: 3,
    borderColor: '#000',
    borderBottomWidth: 8, 
  },
  btnInner: {
    paddingVertical: 18, 
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnPressed: {
    transform: [{ translateY: 4 }],
    borderBottomWidth: 4,
  },
  btnIcon: {
    fontSize: 24,
    marginRight: 10,
  },
  btnText: { 
    color: "#FFF", 
    fontWeight: "900", 
    fontSize: 20,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: {width: 1, height: 1},
    textShadowRadius: 1,
    letterSpacing: 1,
  },
  logo: {
  width: 160,
  height: 160,
  marginBottom: 15,
},

  modalOverlay: { 
    flex: 1, 
    backgroundColor: 'rgba(0,0,0,0.85)',
    justifyContent: 'center', 
    alignItems: 'center',
    padding: 20,
  },
  modalContent: { 
    backgroundColor: THEME.cardBg, 
    borderRadius: 20, 
    padding: 25, 
    width: '100%',
    maxWidth: 350,
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#000',
    borderBottomWidth: 10,
  },
  modalHeader: {
      backgroundColor: THEME.secondaryBtn,
      paddingHorizontal: 20,
      paddingVertical: 10,
      borderRadius: 10,
      marginBottom: 20,
      borderWidth: 2,
      borderColor: '#000',
      transform: [{rotate: '-2deg'}]
  },
  modalTitle: { 
    fontSize: 28, 
    fontWeight: '900', 
    color: '#FFF', 
    textShadowColor: '#000',
    textShadowOffset: {width: 2, height: 2},
    textShadowRadius: 0,
  },
  instructionList: { 
      width: '100%', 
      marginBottom: 25, 
      backgroundColor: 'rgba(0,0,0,0.2)',
      padding: 15,
      borderRadius: 10,
  },
  textInstruction: { 
      fontSize: 18, 
      color: '#FFF', 
      marginBottom: 10, 
      fontWeight: '600' 
  },
  btnModalAction: {
    backgroundColor: THEME.accent,
    paddingVertical: 15,
    width: '100%',
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#000',
    borderBottomWidth: 6,
  },
  btnModalText: { 
      color: '#000', 
      fontWeight: '900', 
      fontSize: 20 
  },
  btnLevel: {
    width: '100%',
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 3,
    borderColor: '#000',
    borderBottomWidth: 6,
    alignItems: 'center',
  },
  levelEasy: { backgroundColor: '#00E676' }, 
  levelHard: { backgroundColor: '#FF3D00' },
  levelTitle: { 
      fontSize: 22, 
      fontWeight: '900', 
      color: '#000',
      textTransform: 'uppercase'
  },
  btnClose: { marginTop: 10, padding: 10 },
  btnCloseText: { color: '#FFF', fontWeight: 'bold', textDecorationLine: 'underline' },
  gameContainer: { flex: 1, backgroundColor: '#1A0029' },
  headerGame: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: THEME.cardBg,
    borderBottomWidth: 4,
    borderBottomColor: '#000',
  },
  btnBack: {
    width: 45, height: 45,
    backgroundColor: '#FF3D00', 
    borderRadius: 8,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#000',
    borderBottomWidth: 4,
  },
  btnBackIcon: { fontSize: 24, color: '#FFF', fontWeight: 'bold' },
  headerTitleContainer: { alignItems: 'flex-end' },
  gameTitle: { 
      fontSize: 20, 
      fontWeight: '900', 
      color: THEME.accent,
      textShadowColor: '#000',
      textShadowOffset: {width: 1, height: 1}, 
      textShadowRadius: 0
  },
  scoreBadge: {
      backgroundColor: '#000',
      paddingHorizontal: 10,
      paddingVertical: 2,
      borderRadius: 5,
      marginTop: 4,
  },
  gameProgress: { fontSize: 16, fontWeight: 'bold', color: '#00E676' },
  gameScrollContent: { padding: 20, paddingBottom: 50 },
  gridCard: {
    backgroundColor: '#3D0043',
    borderRadius: 15,
    padding: 10,
    borderWidth: 4,
    borderColor: '#000',
    marginBottom: 20,
    alignItems: 'center',
    width: '100%',
  },
  gridWrapper: { },
  gridContainer: { 
      backgroundColor: '#F0E6EF', 
      borderWidth: 2, 
      borderColor: '#000' 
  },
  cell: {
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
  },
  wordListContainer: { 
      width: '100%',
      backgroundColor: '#2E0249',
      padding: 15,
      borderRadius: 15,
      borderWidth: 2,
      borderColor: '#570A57'
  },
  sectionTitle: { 
    fontSize: 18, 
    fontWeight: '900', 
    color: '#FFF', 
    marginBottom: 15,
    textAlign: 'center',
    textDecorationLine: 'underline'
  },
  wordListGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },
  wordChip: {
    backgroundColor: '#000',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
    margin: 5,
    borderWidth: 1,
    borderColor: '#570A57',
  },
  wordChipFound: {
    backgroundColor: '#00E676',
    borderColor: '#00E676',
    transform: [{scale: 1.05}]
  },
  wordChipText: { color: '#AAA', fontWeight: 'bold', fontSize: 14 },
  wordChipTextFound: { color: '#000', fontWeight: '900' },
});

function generarSopaDeLetras(filas = 13, columnas = 13, palabras: string[]): { matriz: string[][]; info: WordInfo[] } {
  const letras = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const dirs = [
    { dx: 1, dy: 0 }, { dx: -1, dy: 0 },
    { dx: 0, dy: 1 }, { dx: 0, dy: -1 },
    { dx: 1, dy: 1 }, { dx: 1, dy: -1 },
    { dx: -1, dy: 1 }, { dx: -1, dy: -1 },
  ];

  let matriz: string[][] = Array.from({ length: filas }, () => Array(columnas).fill(""));
  const info: WordInfo[] = [];

  palabras.forEach((palabra) => {
    const mayus = palabra.toUpperCase().trim();
    let colocado = false;
    let intentos = 0;

    while (!colocado && intentos < 500) {
      intentos++;
      const dir = dirs[Math.floor(Math.random() * dirs.length)];
      const r0 = Math.floor(Math.random() * filas);
      const c0 = Math.floor(Math.random() * columnas);
      const rf = r0 + dir.dy * (mayus.length - 1);
      const cf = c0 + dir.dx * (mayus.length - 1);
      if (rf < 0 || rf >= filas || cf < 0 || cf >= columnas) continue;

      let ok = true;
      const posiciones: CellPosition[] = [];
      for (let k = 0; k < mayus.length; k++) {
        const r = r0 + dir.dy * k;
        const c = c0 + dir.dx * k;
        if (matriz[r][c] !== "" && matriz[r][c] !== mayus[k]) {
          ok = false;
          break;
        }
        posiciones.push({ r, c });
      }

      if (!ok) continue;

      posiciones.forEach(({ r, c }, i) => (matriz[r][c] = mayus[i]));
      info.push({ word: mayus, found: false, positions: posiciones });
      colocado = true;
    }

    if (!colocado) info.push({ word: mayus, found: false, positions: [] });
  });

  for (let r = 0; r < filas; r++) {
    for (let c = 0; c < columnas; c++) {
      if (!matriz[r][c])
        matriz[r][c] = letras[Math.floor(Math.random() * letras.length)];
    }
  }

  return { matriz, info };
}

const SplashLogo = () => (
  <View style={styles.splashContainer}>
    <View style={styles.logoBlock}>
        <Text style={styles.logoText}>WORD</Text>
        <Text style={[styles.logoText, {color: THEME.accent}]}>HUNTER</Text>
        <Text style={styles.logoIcon}>🕹</Text>
    </View>
    <Text style={styles.loadingText}>LOADING...</Text>
  </View>
);

export default function App() {
  const [isSplashVisible, setIsSplashVisible] = useState(true);
  const fadeAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    setTimeout(() => {
        Animated.timing(fadeAnim, {
            toValue: 0,
            duration: 500,
            useNativeDriver: true,
        }).start(() => {
            setIsSplashVisible(false);
        });
    }, 2000);
  }, []);

  const [modalVisible, setModalVisible] = useState(false);
  const [modalDiffVisible, setModalDiffVisible] = useState(false);
  const [modalGameVisible, setModalGameVisible] = useState(false);

  const [sopa, setSopa] = useState<string[][]>([]);
  const [palabrasInfo, setPalabrasInfo] = useState<WordInfo[]>([]);
  const [gridLayout, setGridLayout] = useState<any>(null);
  const [currentLevel, setCurrentLevel] = useState("");
  const [selectionPreview, setSelectionPreview] = useState<CellPosition[]>([]);

  const sopaRef = useRef<string[][]>([]);
  const palabrasInfoRef = useRef<WordInfo[]>([]);
  const gridLayoutRef = useRef<any>(null);
  const filasRef = useRef(10);
  const columnasRef = useRef(10);
  const selectedCellsRef = useRef<CellPosition[]>([]); 
  const selectionDirectionRef = useRef<number | null>(null);
  const anchorCellRef = useRef<CellPosition | null>(null);

  useEffect(() => { 
    sopaRef.current = sopa; 
  }, [sopa]);
  
  useEffect(() => { 
    palabrasInfoRef.current = palabrasInfo; 
  }, [palabrasInfo]);
  
  useEffect(() => { 
    gridLayoutRef.current = gridLayout; 
  }, [gridLayout]);

  const iniciarJuego = (nivel: 'facil' | 'dificil') => {
    let filas, columnas, palabras;
    
    if (nivel === 'facil') {
        filas = 8; 
        columnas = 8;
        palabras = ["SOL", "LUNA", "AGUA", "MAR", "CIELO", "TIERRA"];
        setCurrentLevel("NIVEL FÁCIL");
    } else {
        filas = 12; 
        columnas = 12;
        palabras = ["REACT", "NATIVE", "CODIGO", "EXAMEN", "MOVIL", "JAVA"];
        setCurrentLevel("NIVEL DIFÍCIL");
    }

    filasRef.current = filas;
    columnasRef.current = columnas;

    const resultado = generarSopaDeLetras(filas, columnas, palabras);
    
    setSopa(resultado.matriz);
    setPalabrasInfo(resultado.info.map((p) => ({ ...p, found: false })));
    
    selectedCellsRef.current = [];
    setSelectionPreview([]);
    
    setModalDiffVisible(false);
    setGridLayout({ x: 0, y: 0, width: 700, height: 700 });
    setModalGameVisible(true);
  };

  const checkSelectionAndMark = (selectedCells: CellPosition[]) => {
    if (selectedCells.length < 2) return;

    const currentSopa = sopaRef.current;
    const currentInfo = palabrasInfoRef.current;

    if (!currentSopa.length) return;

    const palabra = selectedCells.map(({ r, c }) => 
        (currentSopa[r] && currentSopa[r][c]) ? currentSopa[r][c] : ""
    ).join("");
    
    const rev = palabra.split("").reverse().join("");
    
    let matchIndex = -1;

    for (let i = 0; i < currentInfo.length; i++) {
        const p = currentInfo[i];
        if (!p.found && (p.word === palabra || p.word === rev)) {
            matchIndex = i;
            break;
        }
    }

    if (matchIndex >= 0) {
      setPalabrasInfo((prev) => {
        const nuevas = [...prev];
        const originalPositions = currentInfo[matchIndex].positions;
        nuevas[matchIndex] = { ...nuevas[matchIndex], found: true, positions: originalPositions };
        
        const todasEncontradas = nuevas.every(p => p.found);
        if (todasEncontradas) {
             Alert.alert("¡VICTORIA! 🏆", "¡Has arrasado con este nivel!", [
                { text: "GENIAL", onPress: () => setModalGameVisible(false) }
            ]);
        }
        return nuevas;
      });
    }
  };

  

const handleTouch = (event: any) => {
    const layout = gridLayoutRef.current;
    if (!layout) return;

    const { pageX, pageY } = event.nativeEvent;
    if (!pageX || !pageY) return;

    const { x, y, width, height } = layout;

    if (!width || !height) return;

    const locationX = pageX - x;
    const locationY = pageY - y;

    if (locationX < 0 || locationY < 0 || locationX > width || locationY > height) return;

    const cols = columnasRef.current;
    const fils = filasRef.current;

 
    const c = Math.floor((locationX / width) * cols);
    const r = Math.floor((locationY / height) * fils);

    if (r < 0 || c < 0 || r >= fils || c >= cols) return;

    const selected = selectedCellsRef.current;

   
    if (selected.length === 0) {
        anchorCellRef.current = { r, c };
        selectionDirectionRef.current = SelectionDirection.UNDEFINED;
        selected.push({ r, c });
        setSelectionPreview([...selected]);
        return;
    }

    const lastCell = selected[selected.length - 1];
    if (lastCell.r === r && lastCell.c === c) return;

    const first = anchorCellRef.current;
    if (!first) return;

    
    if (selectionDirectionRef.current === SelectionDirection.UNDEFINED) {
        const dr = Math.abs(r - first.r);
        const dc = Math.abs(c - first.c);

        if (dr === 0 && dc > 0) {
            selectionDirectionRef.current = SelectionDirection.HORIZONTAL;
        } else if (dc === 0 && dr > 0) {
            selectionDirectionRef.current = SelectionDirection.VERTICAL;
        } else if (dr > 0 && dc > 0 && Math.abs(dr / dc - 1) < 0.5) {
           
            selectionDirectionRef.current = SelectionDirection.DIAGONAL;
        } else {
            
            return;
        }
    }

    
    let finalR = r;
    let finalC = c;

    const drTotal = finalR - first.r;
    const dcTotal = finalC - first.c;

    switch (selectionDirectionRef.current) {
        case SelectionDirection.HORIZONTAL:
            finalR = first.r; 
            break;
        case SelectionDirection.VERTICAL:
            finalC = first.c; 
            break;
        case SelectionDirection.DIAGONAL:
           
            if (Math.abs(drTotal) !== Math.abs(dcTotal)) {
                
                const absDr = Math.abs(drTotal);
                const absDc = Math.abs(dcTotal);
                
                
                const length = Math.max(absDr, absDc);
                
                
                finalR = first.r + Math.sign(drTotal) * length;
                finalC = first.c + Math.sign(dcTotal) * length;
            }
            break;
    }
    
    
    if (finalR < 0 || finalC < 0 || finalR >= fils || finalC >= cols) {
        
        return;
    }

   
    const newSelection: CellPosition[] = [];
    const dr = Math.sign(finalR - first.r);
    const dc = Math.sign(finalC - first.c);

    let rr = first.r;
    let cc = first.c;

    
    while (true) {
        newSelection.push({ r: rr, c: cc });
        
       
        if (rr === finalR && cc === finalC) break;
        
        rr += dr;
        cc += dc;
    }

    selectedCellsRef.current = newSelection;
    setSelectionPreview([...newSelection]);
};

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      
      onPanResponderGrant: (e) => {
        selectedCellsRef.current = [];
        selectionDirectionRef.current = null;
        anchorCellRef.current = null;
        setSelectionPreview([]);
        handleTouch(e);
      },
      onPanResponderMove: (e) => {
        handleTouch(e);
      },
      onPanResponderRelease: () => {
        selectionDirectionRef.current = null;
        anchorCellRef.current = null;
        checkSelectionAndMark(selectedCellsRef.current);
        selectedCellsRef.current = [];
        setSelectionPreview([]);
      },
    })
  ).current;

  const isSelected = (r: number, c: number) => {
    return selectionPreview.some((s) => s.r === r && s.c === c);
  };
  
  const isFound = (r: number, c: number) => {
    return palabrasInfo.some((p) => p.found && p.positions.some((pos) => pos.r === r && pos.c === c));
  };

  const renderGrid = (layout: { width: number, height: number }) => {
    const screenWidth = Dimensions.get('window').width;
    const maxGridSize = Math.min(layout.width - 20, screenWidth - 30);
    const cols = columnasRef.current;
    const rows = filasRef.current;
    const cellSize = maxGridSize / Math.max(cols, rows);

    return (
        <View 
          style={[styles.gridContainer, { width: maxGridSize, height: cellSize * rows }]}
          onLayout={(e) => {
            e.currentTarget.measure((x, y, width, height, pageX, pageY) => {
              gridLayoutRef.current = { x: pageX, y: pageY, width, height };
            });
          }}
        >
          {sopa.map((fila, r) => (
            <View key={r} style={{ flexDirection: "row", height: cellSize }}>
              {fila.map((letra, c) => {
                const selected = isSelected(r, c);
                const found = isFound(r, c);
                
                const bg = found ? THEME.cellFound : selected ? THEME.cellSelected : "transparent";
                const txtColor = found ? "#000" : selected ? "#fff" : "#2E0249";

                return (
                  <View
                    key={`${r}-${c}`}
                    pointerEvents="none" 
                    style={[
                        styles.cell,
                        { 
                            width: cellSize, 
                            height: cellSize,
                            backgroundColor: bg,
                        }
                    ]}
                  >
                    <Text style={{ 
                        fontSize: Math.max(cellSize * 0.6, 16),
                        color: txtColor,
                        fontWeight: "900",
                        textShadowColor: found || selected ? 'rgba(0,0,0,0.5)' : 'transparent',
                        textShadowOffset: { width: 1, height: 1 },
                        textShadowRadius: 1
                    }}>
                      {letra}
                    </Text>
                  </View>
                );
              })}
            </View>
          ))}
        </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={THEME.background} />
      
      <View style={styles.mainContent}>
        <View style={styles.headerBox}>
            <View style={styles.logoContainer}>
            <Text style={styles.titleMain}>WORD</Text>
            <Text style={[styles.titleMain, {color: THEME.accent, marginTop: -10}]}>HUNTER</Text>
            </View>
            <Text style={styles.subtitle}>¡ENCUENTRALAS TODAS!</Text>
            <Image 
      source={require("./assets/ICON.png")}
      style={styles.logo}
      resizeMode="contain"
    />
        </View>

        <View style={styles.buttonContainer}>
          <Pressable 
            style={({ pressed }) => [styles.btnPrimary, pressed && styles.btnPressed]} 
            onPress={() => setModalDiffVisible(true)}>
            <View style={styles.btnInner}>
                <Text style={styles.btnIcon}>👾</Text>
                <Text style={styles.btnText}>JUGAR</Text>
            </View>
          </Pressable>
          
          <Pressable 
            style={({ pressed }) => [styles.btnSecondary, pressed && styles.btnPressed]} 
            onPress={() => setModalVisible(true)}>
            <View style={styles.btnInner}>
                <Text style={styles.btnIcon}>❓</Text>
                <Text style={styles.btnText}>INSTRUCCIONES</Text>
            </View>
          </Pressable>
        </View>

        <Modal visible={modalVisible} animationType="slide" transparent>
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <View style={styles.modalHeader}>
                        <Text style={styles.modalTitle}>REGLAS</Text>
                    </View>
                    <View style={styles.instructionList}>
                        <Text style={styles.textInstruction}>1. Busca las palabras listadas.</Text>
                        <Text style={styles.textInstruction}>2. Desliza el dedo para marcar.</Text>
                        <Text style={styles.textInstruction}>3. Completa el tablero.</Text>
                    </View>
                    <Pressable 
                      style={({ pressed }) => [styles.btnModalAction, pressed && styles.btnPressed]} 
                      onPress={() => setModalVisible(false)}>
                        <Text style={styles.btnModalText}>¡VAMOS!</Text>
                    </Pressable>
                </View>
            </View>
        </Modal>

        <Modal visible={modalDiffVisible} animationType="slide" transparent>
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <View style={styles.modalHeader}>
                        <Text style={styles.modalTitle}>DIFICULTAD</Text>
                    </View>
                    
                    <Pressable 
                      style={({ pressed }) => [styles.btnLevel, styles.levelEasy, pressed && styles.btnPressed]} 
                      onPress={() => iniciarJuego('facil')}>
                        <Text style={styles.levelTitle}>FACIL (8x8)</Text>
                    </Pressable>
                    
                    <Pressable 
                      style={({ pressed }) => [styles.btnLevel, styles.levelHard, pressed && styles.btnPressed]} 
                      onPress={() => iniciarJuego('dificil')}>
                        <Text style={styles.levelTitle}>DIFICIL (12x12)</Text>
                    </Pressable>
                    
                    <Pressable 
                      style={styles.btnClose} 
                      onPress={() => setModalDiffVisible(false)}>
                        <Text style={styles.btnCloseText}>CANCELAR</Text>
                    </Pressable>
                </View>
            </View>
        </Modal>

        <Modal visible={modalGameVisible} animationType="none" onRequestClose={() => setModalGameVisible(false)}>
            <SafeAreaView style={styles.gameContainer}>
                <View style={styles.headerGame}>
                    <Pressable onPress={() => setModalGameVisible(false)} style={styles.btnBack}>
                        <Text style={styles.btnBackIcon}>✖</Text>
                    </Pressable>
                    <View style={styles.headerTitleContainer}>
                        <Text style={styles.gameTitle}>{currentLevel}</Text>
                        <View style={styles.scoreBadge}>
                            <Text style={styles.gameProgress}>
                                {palabrasInfo.filter(p => p.found).length}/{palabrasInfo.length}
                            </Text>
                        </View>
                    </View>
                </View>

                <ScrollView contentContainerStyle={styles.gameScrollContent} bounces={false}>
                  <View style={styles.gridCard}>
                      <View 
                          style={styles.gridWrapper}
                          {...panResponder.panHandlers}>
                          {gridLayout && renderGrid(gridLayout)}
                      </View>
                  </View>

                  <View style={styles.wordListContainer}>
                      <Text style={styles.sectionTitle}>MISIONES</Text>
                      <View style={styles.wordListGrid}>
                        {palabrasInfo.map((p, i) => (
                            <View key={i} style={[styles.wordChip, p.found && styles.wordChipFound]}>
                                <Text style={[styles.wordChipText, p.found && styles.wordChipTextFound]}>
                                    {p.word}
                                </Text>
                            </View>
                        ))}
                      </View>
                  </View>
                </ScrollView>
            </SafeAreaView>
        </Modal>
      </View>

      {isSplashVisible && (
        <Animated.View 
          style={[styles.splashOverlay, { opacity: fadeAnim }]} 
          pointerEvents="none"
        >
           <SplashLogo />
        </Animated.View>
      )}

    </SafeAreaView>
  );
}