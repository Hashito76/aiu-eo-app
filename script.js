document.addEventListener('DOMContentLoaded', () => {

    const hiraganaData = {
        'あ': { word: 'あさひ', reading: 'あさひ', illustration: 'にこにこ笑っている太陽が、山のうしろから顔を出している、元気でかわいいイラスト。', callout: '「あ！あさひがのぼってきたよ。きらきら、きれいだね。おはよう！」' },
        'い': { word: 'いす', reading: 'いす', illustration: 'くまさんの形をした、もこもこで座り心地のよさそうな椅子のイラスト。', callout: '「ふかふかの、いすがあるよ。どうぞ、すわってひとやすみ。」' },
        'う': { word: 'うた', reading: 'うた', illustration: '楽しそうに歌っている動物たち（うさぎ、りす、ことり）と、周りに浮かぶ音符（♪）のかわいいイラスト。', callout: '「たのしい、うたをうたおう！どんな歌がすき？」' },
        'え': { word: 'えほん', reading: 'えほん', illustration: '開くと、お城や動物が飛び出して見える「しかけ絵本」の、わくわくするようなイラスト。', callout: '「さあ、えほんのじかんだよ。どきどき、わくわく、どんなお話かな？」' },
        'お': { word: 'おもちゃ', reading: 'おもちゃ', illustration: '星の形をした魔法のステッキから、きらきらした光が出ている、シンプルでかわいいイラスト。', callout: '「見て！きらきら星のステッキだよ。ふると、きれいな音がするんだ。」' },
        'か': { word: 'かさ', reading: 'かさ', illustration: 'カエルや水玉模様の、持ち手がにっこり笑っている傘のイラスト。', callout: '「あめがふってきたね。かわいい かさをさして、おでかけしよう。」' },
        'き': { word: 'きりん', reading: 'きりん', illustration: 'とても首が長く、優しい顔をしたキリンが、雲の近くの葉っぱを食べているイラスト。', callout: '「わあ、くびのながーい、きりんさんだ。高いところの葉っぱも、もぐもぐ。」' },
        'く': { word: 'くつ', reading: 'くつ', illustration: '左右おそろいの、蝶々結びの靴紐がついたピカピカのスニーカー。', callout: '「新しいくつをはいて、公園までかけっこしよう！よーい、どん！」' },
        'け': { word: 'ケーキ', reading: 'ケーキ', illustration: 'ろうそくが一本立った、真っ赤ないちごが乗っているホールケーキ。', callout: '「おたんじょうび、おめでとう！いちごのケーキ、おいしそうだね。」' },
        'こ': { word: 'こいのぼり', reading: 'こいのぼり', illustration: '青空を背景に、お父さん・お母さん・子どもの３匹の鯉のぼりが楽しそうに泳いでいる。', callout: '「見て、こいのぼりだ。お空を気持ちよさそうに、すいすい泳いでる。」' },
        'さ': { word: 'さくらんぼ', reading: 'さくらんぼ', illustration: '仲良く二つ並んで、葉っぱの帽子をかぶっている、つやつやのさくらんぼ。', callout: '「ふたごのさくらんぼ、かわいいね。ひとつどうぞ、あーん。」' },
        'し': { word: 'しんごう', reading: 'しんごう', illustration: '青いランプがにっこり笑っている、歩行者用の信号機。', callout: '「しんごうが青になったよ。右をみて、左をみて、手をあげて渡ろうね。」' },
        'す': { word: 'すいか', reading: 'すいか', illustration: '赤くて瑞々しい、黒い種がちょんちょんとついた、三角形に切られたスイカ。', callout: '「おおきな、すいか！ぱかっと割って、みんなで食べよう。甘いかな？」' },
        'せ': { word: 'せっけん', reading: 'せっけん', illustration: 'たくさんの泡に包まれた、にこにこ顔の石鹸。', callout: '「おててをあらおう。せっけんで、あわあわもこもこ、いい匂い。」' },
        'そ': { word: 'そら', reading: 'そら', illustration: '広がる青空に、白い飛行機雲が一本長く伸びている、爽やかなイラスト。', callout: '「見上げてごらん、きれいな青いそら。ひこうき雲が、どこまでも続いてる。」' },
        'た': { word: 'たんぽぽ', reading: 'たんぽぽ', illustration: 'ふわふわの綿毛が、風に乗って数本飛んでいっているタンポポ。', callout: '「たんぽぽのわたげ、みーつけた。ふーって吹いて、飛ばしてみよう。」' },
        'ち': { word: 'ちゅーりっぷ', reading: 'ちゅーりっぷ', illustration: '赤・白・黄色のチューリップが３本並んで、少し首を傾げているような可愛いイラスト。', callout: '「赤、白、黄色、いろんな色のちゅーりっぷが咲いたね。きれいだね。」' },
        'つ': { word: 'つみき', reading: 'つみき', illustration: '三角、丸、四角のカラフルな積み木が、少し斜めに積まれているイラスト。', callout: '「つみきを高く積んでみよう。お空まで届くかな？」' },
        'て': { word: 'てがみ', reading: 'てがみ', illustration: 'ハートのシールで封がされた、かわいい封筒。', callout: '「おじいちゃん、おばあちゃんに、てがみを書こうか。大好きって伝えよう。」' },
        'と': { word: 'とまと', reading: 'とまと', illustration: 'ヘタが緑色で、顔が描かれた真っ赤でつやつやのトマト。', callout: '「お日様をたくさん浴びて、とまとが真っ赤になったよ。おいしそう。」' },
        'な': { word: 'ながれぼし', reading: 'ながれぼし', illustration: '満点の星空に、キラキラと尾を引いて流れる一つの流れ星。', callout: '「あっ、ながれぼし！急いでお願いごとを３回言わなくちゃ。」' },
        'に': { word: 'にじ', reading: 'にじ', illustration: '空にかかる七色の大きな虹の橋。両端には雲がある。', callout: '「雨がやんだら、お空に大きくてきれいな、にじがかかったよ。」' },
        'ぬ': { word: 'ぬいぐるみ', reading: 'ぬいぐるみ', illustration: '少し首をかしげた、愛嬌のあるくまのぬいぐるみ。', callout: '「くまのぬいぐるみ、ぎゅーってすると、ふわふわで気持ちいいね。」' },
        'ね': { word: 'ねこ', reading: 'ねこ', illustration: '窓辺で丸くなって、気持ちよさそうに目を細めて眠っている猫。', callout: '「ねこさんが、ひなたぼっこしてる。気持ちよさそうに、ごろごろ言ってるね。」' },
        'の': { word: 'のりもの', reading: 'のりもの', illustration: 'バス、電車、飛行機がデフォルメされて可愛く並んでいるイラスト。', callout: '「バスに乗って、電車に乗って、いろんなのりもので冒険に出かけよう！」' },
        'は': { word: 'はなび', reading: 'はなび', illustration: '夜空に大きく開いた、カラフルでキラキラした打ち上げ花火。', callout: '「夜空に、きれいなはなびが上がったよ。ぱっと開いて、きれいだね。」' },
        'ひ': { word: 'ひまわり', reading: 'ひまわり', illustration: '太陽の方を向いて、にっこり笑っている顔が描かれた大きなひまわり。', callout: '「お日様に向かって咲く、ひまわり。にこにこ笑っているみたいだね。」' },
        'ふ': { word: 'ふうせん', reading: 'ふうせん', illustration: '糸がついた赤い風船が、ふわふわと浮かんでいる様子。', callout: '「赤いふうせん、ふわふわ。手を離したら、お空に飛んでいっちゃうかな？」' },
        'へ': { word: 'へりこぷたー', reading: 'へりこぷたー', illustration: 'プロペラをくるくる回しながら、空を飛んでいる可愛いヘリコプター。', callout: '「プロペラを回して、へりこぷたーが飛んでいくよ。ばいばーい！」' },
        'ほ': { word: 'ほし', reading: 'ほし', illustration: 'キラキラと金色に輝く、にっこり笑った星。', callout: '「夜になったら、お空にきらきらのおほしさま。一番星、みーつけた。」' },
        'ま': { word: 'まま', reading: 'まま', illustration: '子どもを優しく抱きしめている、にこやかなお母さんのイラスト。', callout: '「世界で一番大好きな、ままだよ。いつもありがとう。」' },
        'み': { word: 'みかん', reading: 'みかん', illustration: 'ヘタがちょこんとついた、丸くて可愛いみかん。', callout: '「こたつでみかん、おいしいね。皮をむいて、どうぞ。」' },
        'む': { word: 'むしめがね', reading: 'むしめがね', illustration: '葉っぱの上の小さなアリを、虫眼鏡で覗いているイラスト。', callout: '「むしめがねで、ありさんを見てみよう。わあ、大きく見えるね！」' },
        'め': { word: 'めだまやき', reading: 'めだまやき', illustration: '黄身がにっこり笑っている、フライパンの上の美味しそうな目玉焼き。', callout: '「今日の朝ごはんは、めだまやき。お日様みたいでおいしそうだね。」' },
        'も': { word: 'もも', reading: 'もも', illustration: '少しハートの形に似た、ピンク色の瑞々しい桃。', callout: '「ピンクで、いい匂いのもも。とっても甘くて、おいしいよ。」' },
        'や': { word: 'やさい', reading: 'やさい', illustration: 'トマト、にんじん、ピーマンが、にこにこ顔で並んでいるイラスト。', callout: '「トマト、にんじん、ピーマン。いろんなやさいを食べると、元気になるよ。」' },
        'ゆ': { word: 'ゆきだるま', reading: 'ゆきだるま', illustration: 'バケツの帽子をかぶり、木の枝の手をした、にっこり笑う雪だるま。', callout: '「雪がいっぱい降ったら、大きくてまんまるな、ゆきだるまを作ろう。」' },
        'よ': { word: 'ようちえん', reading: 'ようちえん', illustration: '楽しそうな子どもたちが、手をつないでいる幼稚園の建物の前。', callout: '「ようちえんには、お友達がいっぱい。明日もみんなで遊ぼうね。」' },
        'ら': { word: 'らっこ', reading: 'らっこ', illustration: '海にぷかぷか浮かびながら、お腹の上で貝を割っている可愛いラッコ。', callout: '「らっこさんが、お腹の上で貝をコンコン！上手だね。」' },
        'り': { word: 'りす', reading: 'りす', illustration: '頬袋をどんぐりでいっぱいにした、可愛いリス。', callout: '「りすさんが、ほっぺをぷくーってさせて、どんぐりを運んでいるよ。」' },
        'る': { word: 'るんるん', reading: 'るんるん', illustration: '♪マークを周りに飛ばしながら、楽しそうにスキップしている子どものイラスト。', callout: '「明日は遠足、楽しみだね。るんるん気分で、スキップしちゃおう！」' },
        'れ': { word: 'れっしゃ', reading: 'れっしゃ', illustration: '窓から動物たちが顔を出している、カラフルで長い列車。', callout: '「長ーいれっしゃがやってきた。ガタンゴトン、どこまで行くのかな？」' },
        'ろ': { word: 'ろうそく', reading: 'ろうそく', illustration: 'ケーキの上で、炎をゆらゆらさせている一本のろうそく。', callout: '「おたんじょうびケーキの、ろうそくの火を、ふーって消してね。おめでとう。」' },
        'わ': { word: 'わなげ', reading: 'わなげ', illustration: 'ポールに向かって、カラフルな輪が飛んでいっている輪投げのイラスト。', callout: '「わなげで遊ぼう。あの赤い棒をねらって、えいっ！」' },
        'を': { word: 'ほんをよむ', reading: 'ほんをよむ', illustration: '親子で一緒に、大きな絵本を広げて読んでいる、温かい雰囲気のイラスト。', callout: '「楽しい絵本を、一緒に読もうか。お膝にどうぞ。」' },
        'ん': { word: 'ぱん', reading: 'ぱん', illustration: 'こんがりと焼き色のついた、にこにこ顔の食パン。', callout: '「焼きたての、ぱんだよ。ふわふわで、とってもいい匂い。」' },
    };

    const selectionGrid = document.getElementById('selection-grid');
    const drillArea = document.getElementById('drill-area');
    const characterDisplay = document.getElementById('character-display');
    const wordDisplay = document.getElementById('word-display');
    const illustrationIdea = document.getElementById('illustration-idea');
    const calloutArea = document.getElementById('callout-area');
    const playSoundButton = document.getElementById('play-sound-button');
    const clearCanvasButton = document.getElementById('clear-canvas-button');

    const canvas = document.getElementById('drawing-canvas');
    const ctx = canvas.getContext('2d');
    let drawing = false;
    let currentCharacter = 'あ';

    // Initialize selection grid
    Object.keys(hiraganaData).forEach(char => {
        const button = document.createElement('button');
        button.textContent = char;
        button.className = 'hiragana-button';
        button.addEventListener('click', () => selectCharacter(char));
        selectionGrid.appendChild(button);
    });

    function selectCharacter(char) {
        currentCharacter = char;
        const data = hiraganaData[char];
        characterDisplay.textContent = char;
        wordDisplay.textContent = data.word;
        illustrationIdea.textContent = `イラストのイメージ：${data.illustration}`;
        calloutArea.textContent = data.callout;
        drillArea.classList.remove('hidden');
        clearCanvas();
        speak(char); // Speak the character when selected
    }

    function speak(text) {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'ja-JP';
            speechSynthesis.speak(utterance);
        }
    }

    // Sound Button Event
    playSoundButton.addEventListener('click', () => {
        const data = hiraganaData[currentCharacter];
        speak(currentCharacter);
        setTimeout(() => speak(data.reading), 500); // Speak word after a short delay
    });

    // Canvas setup
    function clearCanvas() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        // Draw faint character in the background for tracing
        ctx.font = 'bold 200px sans-serif';
        ctx.fillStyle = '#e0e0e0'; // Light grey
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(currentCharacter, canvas.width / 2, canvas.height / 2);
    }

    function startDrawing(e) {
        drawing = true;
        draw(e);
    }

    function stopDrawing() {
        drawing = false;
        ctx.beginPath();
    }

    function draw(e) {
        if (!drawing) return;
        
        e.preventDefault(); // Prevent scrolling on touch devices

        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        ctx.strokeStyle = '#ff6347';

        const rect = canvas.getBoundingClientRect();
        const x = (e.clientX || e.touches[0].clientX) - rect.left;
        const y = (e.clientY || e.touches[0].clientY) - rect.top;

        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x, y);
    }

    // Canvas Event Listeners
    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseout', stopDrawing);
    
    canvas.addEventListener('touchstart', startDrawing);
    canvas.addEventListener('touchmove', draw);
    canvas.addEventListener('touchend', stopDrawing);

    clearCanvasButton.addEventListener('click', clearCanvas);

    // Navigation Button Logic
    const prevButton = document.getElementById('prev-button');
    const nextButton = document.getElementById('next-button');
    const hiraganaCharacters = Object.keys(hiraganaData);

    prevButton.addEventListener('click', () => {
        const currentIndex = hiraganaCharacters.indexOf(currentCharacter);
        const newIndex = (currentIndex - 1 + hiraganaCharacters.length) % hiraganaCharacters.length;
        selectCharacter(hiraganaCharacters[newIndex]);
    });

    nextButton.addEventListener('click', () => {
        const currentIndex = hiraganaCharacters.indexOf(currentCharacter);
        const newIndex = (currentIndex + 1) % hiraganaCharacters.length;
        selectCharacter(hiraganaCharacters[newIndex]);
    });
});
