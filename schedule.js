// Schedule Event Details Data
const eventData = {
    band1: {
        title: '軽音楽部ライブ',
        time: '11:00 - 11:45（1日目）',
        venue: '📍 屋外ステージ',
        performer: '軽音楽部 〇〇バンド',
        description: '迫力あるロックサウンドで会場を盛り上げます！懐かしの名曲から最新ヒット曲まで、ノリノリのパフォーマンスをお届け。音楽好きは必見です！'
    },
    comedy: {
        title: 'お笑いライブ',
        time: '13:00 - 13:30（1日目）',
        venue: '📍 屋外ステージ',
        performer: '学生芸人たち',
        description: '笑いあり、涙あり（笑いすぎて）！学生芸人たちが繰り広げる爆笑必至のお笑いライブ。コント、漫才、ピン芸など、バラエティ豊かなネタをお楽しみください。'
    },
    bingo: {
        title: 'ビンゴ大会',
        time: '15:00 - 16:00（1日目）',
        venue: '📍 屋外ステージ',
        performer: '深江祭実行委員会',
        description: '豪華景品が当たるかも？！全員参加型のビンゴ大会。ビンゴカードは当日配布します。1日目のフィナーレを盛り上げるお楽しみイベントです。'
    },
    band2: {
        title: '軽音楽部ライブ',
        time: '10:00 - 10:45（2日目）',
        venue: '📍 屋外ステージ',
        performer: '軽音楽部 〇〇バンド',
        description: '2日目も軽音楽部が登場！1日目とは異なるバンド編成で、新たな楽曲をお届けします。朝から元気をチャージできるパワフルなライブです。'
    },
    dancebattle: {
        title: 'ダンスバトル',
        time: '12:00 - 12:45（2日目）',
        venue: '📍 屋外ステージ',
        performer: '各ダンスサークル',
        description: '各サークルが技術とパフォーマンスを競い合う白熱のダンスバトル！即興のフリースタイルバトルもあり、予測不可能な展開に目が離せません。'
    },
    finale: {
        title: 'フィナーレライブ',
        time: '14:00 - 15:30（2日目）',
        venue: '📍 屋外ステージ',
        performer: 'ゲストアーティスト',
        description: '深江祭を締めくくる豪華ゲストアーティストのライブ！2日間の感動のフィナーレを、最高の音楽とともにお楽しみください。（出演者は後日発表）'
    }
};

function openEventDetail(eventId) {
    if (eventId === 'disabled') return;
    
    const event = eventData[eventId];
    if (!event) return;
    
    document.getElementById('modalEventTitle').textContent = event.title;
    document.getElementById('modalEventTime').textContent = event.time;
    document.getElementById('modalEventVenue').textContent = event.venue;
    document.getElementById('modalEventPerformer').textContent = event.performer;
    document.getElementById('modalEventDescription').textContent = event.description;
    
    document.getElementById('eventModal').style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeEventDetail() {
    document.getElementById('eventModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}
