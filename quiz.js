// クイズデータ（後で実際の問題に置き換えてください）
const quizData = {
    1: {
        question: "神戸大学海洋政策科学部が位置するキャンパスはどこでしょうか？",
        choices: [
            "六甲台キャンパス",
            "楠キャンパス",
            "深江キャンパス",
            "名谷キャンパス"
        ],
        correctAnswer: 2  // 0から始まるインデックス（深江キャンパスが正解）
    },
    2: {
        question: "海洋政策科学部で学べる分野はどれでしょうか？",
        choices: [
            "海洋生物学のみ",
            "航海技術のみ",
            "海洋に関する総合的な政策と科学",
            "水産学のみ"
        ],
        correctAnswer: 2
    },
    3: {
        question: "深江祭は年に何回開催されるでしょうか？",
        choices: [
            "年1回",
            "年2回",
            "年3回",
            "毎月開催"
        ],
        correctAnswer: 0
    },
    4: {
        question: "海洋政策科学部のロゴに描かれているものは何でしょうか？",
        choices: [
            "船の舵",
            "羅針盤",
            "錨（いかり）",
            "波"
        ],
        correctAnswer: 1
    },
    5: {
        question: "神戸大学が位置する都市はどこでしょうか？",
        choices: [
            "大阪市",
            "神戸市",
            "京都市",
            "姫路市"
        ],
        correctAnswer: 1
    },
    6: {
        question: "海洋政策科学部の英語名称に含まれる単語はどれでしょうか？",
        choices: [
            "Ocean",
            "Sea",
            "Marine",
            "Water"
        ],
        correctAnswer: 2  // Marine Policy Science
    }
};

// ローカルストレージのキー
const STORAGE_KEY = 'marine_compass_quiz_progress';

// 進捗状況を取得
function getProgress() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        return JSON.parse(saved);
    }
    return {
        1: false, 2: false, 3: false, 4: false, 5: false, 6: false
    };
}

// 進捗状況を保存
function saveProgress(progress) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

// 進捗状況を更新
function updateProgressDisplay() {
    const progress = getProgress();
    let correctCount = 0;
    
    // 各ポイントの状態を更新
    for (let i = 1; i <= 6; i++) {
        const statusElement = document.getElementById(`status${i}`);
        const buttonElement = statusElement.parentElement;
        
        if (progress[i]) {
            correctCount++;
            statusElement.textContent = '正解';
            buttonElement.classList.add('answered');
        } else {
            statusElement.textContent = '未回答';
            buttonElement.classList.remove('answered');
        }
    }
    
    // 正解数と進捗バーを更新
    document.getElementById('correctCount').textContent = correctCount;
    const progressBar = document.getElementById('progressBar');
    progressBar.style.width = `${(correctCount / 6) * 100}%`;
    
    // 全問正解の場合、完了モーダルを表示
    if (correctCount === 6) {
        showCompletion();
    }
}

// クイズモーダルを開く
function openQuiz(pointNumber) {
    const progress = getProgress();
    
    // すでに正解している場合はメッセージを表示
    if (progress[pointNumber]) {
        alert('このクイズはすでに正解しています！');
        return;
    }
    
    const quiz = quizData[pointNumber];
    const modal = document.getElementById('quizModal');
    
    // モーダルの内容を設定
    document.getElementById('quizTitle').textContent = `クイズポイント ${getCircleNumber(pointNumber)}`;
    document.getElementById('question').textContent = quiz.question;
    
    // 選択肢を生成
    const choicesContainer = document.getElementById('choices');
    choicesContainer.innerHTML = '';
    
    quiz.choices.forEach((choice, index) => {
        const button = document.createElement('button');
        button.className = 'choice-button';
        button.textContent = choice;
        button.onclick = () => checkAnswer(pointNumber, index);
        choicesContainer.appendChild(button);
    });
    
    // 結果エリアをクリア
    document.getElementById('result').innerHTML = '';
    document.getElementById('result').className = 'result-message';
    
    // モーダルを表示
    modal.classList.add('active');
}

// クイズモーダルを閉じる
function closeQuiz() {
    const modal = document.getElementById('quizModal');
    modal.classList.remove('active');
}

// 回答をチェック
function checkAnswer(pointNumber, selectedIndex) {
    const quiz = quizData[pointNumber];
    const choicesButtons = document.querySelectorAll('.choice-button');
    const resultDiv = document.getElementById('result');
    
    // すべてのボタンを無効化
    choicesButtons.forEach(button => button.disabled = true);
    
    if (selectedIndex === quiz.correctAnswer) {
        // 正解の場合
        choicesButtons[selectedIndex].classList.add('correct');
        resultDiv.textContent = '正解です！🎉';
        resultDiv.className = 'result-message correct';
        
        // 進捗を保存
        const progress = getProgress();
        progress[pointNumber] = true;
        saveProgress(progress);
        
        // 2秒後にモーダルを閉じて進捗を更新
        setTimeout(() => {
            closeQuiz();
            updateProgressDisplay();
        }, 2000);
    } else {
        // 不正解の場合
        choicesButtons[selectedIndex].classList.add('incorrect');
        choicesButtons[quiz.correctAnswer].classList.add('correct');
        resultDiv.textContent = '残念！もう一度挑戦してください。';
        resultDiv.className = 'result-message incorrect';
        
        // 3秒後にモーダルを閉じる
        setTimeout(() => {
            closeQuiz();
        }, 3000);
    }
}

// 完了モーダルを表示
function showCompletion() {
    const modal = document.getElementById('completionModal');
    modal.classList.add('active');
}

// 完了モーダルを閉じる
function closeCompletion() {
    const modal = document.getElementById('completionModal');
    modal.classList.remove('active');
}

// 数字を丸囲み数字に変換
function getCircleNumber(num) {
    const circles = ['①', '②', '③', '④', '⑤', '⑥'];
    return circles[num - 1] || num;
}

// ページ読み込み時に進捗を更新
if (document.getElementById('progressBar')) {
    updateProgressDisplay();
}

// デバッグ用：進捗をリセットする関数（開発時のみ使用）
function resetProgress() {
    if (confirm('進捗をリセットしますか？')) {
        localStorage.removeItem(STORAGE_KEY);
        if (document.getElementById('progressBar')) {
            updateProgressDisplay();
        }
        alert('進捗をリセットしました');
    }
}

// コンソールにヘルプメッセージを表示
console.log('Marine Compass Quiz System');
console.log('進捗をリセットする場合は、コンソールで resetProgress() を実行してください');
