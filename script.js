// クリック音を読み込む
const clickSound = new Audio("sounds/SE/click1.mp3");

// 音量を設定（0.0～1.0）
clickSound.volume = 0.4;

// クリックされたときの処理
document.addEventListener("click", function (event) {

    // リンクまたはボタンがクリックされたか確認
    const target = event.target;

    if (!(target instanceof Element)) {
        return;
    }

    const clickable = target.closest("a, button");

    if (!clickable) {
        return;
    }

    // 音を最初から再生
    clickSound.currentTime = 0;

    clickSound.play().catch(function (error) {
        console.log("音声を再生できませんでした", error);
    });

});