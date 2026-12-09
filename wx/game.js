var __defProp = Object.defineProperty;
var __typeError = (msg) => {
  throw TypeError(msg);
};
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
;
var g = typeof GameGlobal !== "undefined" ? GameGlobal : typeof globalThis !== "undefined" ? globalThis : this;
if (g) {
  if (!g.crypto || !g.crypto.getRandomValues) {
    g.crypto = {
      getRandomValues: function(array) {
        for (var i = 0; i < array.length; i++) array[i] = Math.floor(Math.random() * 256);
        return array;
      }
    };
  }
  g.navigator = g.navigator || { language: "zh-CN", userAgent: "MicroMessenger minigame" };
  if (typeof g.FormData !== "function") {
    g.FormData = function FormData2() {
    };
  }
  var crypto = g.crypto;
  var navigator = g.navigator;
  var FormData = g.FormData;
  if (!g.localStorage) {
    g.localStorage = {
      getItem: function(key) {
        try {
          var value = wx.getStorageSync(key);
          if (value === "" || value === void 0 || value === null) return null;
          return typeof value === "string" ? value : JSON.stringify(value);
        } catch (error) {
          return null;
        }
      },
      setItem: function(key, value) {
        wx.setStorageSync(key, String(value));
      },
      removeItem: function(key) {
        wx.removeStorageSync(key);
      }
    };
  }
  if (!g.document) {
    g.document = {
      documentElement: { lang: "zh", style: {} },
      body: { style: {}, appendChild: function() {
      }, removeChild: function() {
      } },
      createElement: function() {
        return { style: {}, appendChild: function() {
        }, setAttribute: function() {
        } };
      },
      addEventListener: function() {
      },
      removeEventListener: function() {
      },
      querySelector: function() {
        return null;
      },
      getElementById: function() {
        return null;
      }
    };
  }
  g.window = g;
  g.globalThis = g;
  if (typeof g.queueMicrotask !== "function") {
    g.queueMicrotask = function(callback) {
      if (typeof Promise === "function") {
        Promise.resolve().then(callback).catch(function(error) {
          setTimeout(function() {
            throw error;
          }, 0);
        });
        return;
      }
      setTimeout(callback, 0);
    };
  }
  if (!g.performance || typeof g.performance.now !== "function") {
    var performanceOrigin = Date.now();
    g.performance = {
      now: function() {
        return Date.now() - performanceOrigin;
      },
      timeOrigin: performanceOrigin
    };
  }
  var localStorage = g.localStorage;
  var document = g.document;
  var queueMicrotask = g.queueMicrotask;
  var performance = g.performance;
}
(function() {
  "use strict";
  var _map, _keyTriggers, _valueTriggers, _triggers;
  function joinRoot(codes, path) {
    let root = "";
    for (let i2 = 0; i2 < codes.length; i2++) root += String.fromCharCode(codes[i2]);
    return root + "/" + path;
  }
  function assetUrl(path) {
    return joinRoot([112, 97, 99, 107, 97, 103, 101, 45, 97, 115, 115, 101, 116, 115], path);
  }
  function audioUrl(path) {
    return joinRoot([112, 97, 99, 107, 97, 103, 101, 45, 97, 117, 100, 105, 111], path);
  }
  const en = {
    layout: {
      rotate: "Please rotate your device to play on your phone"
    },
    common: {
      points: "Points",
      penalty: "Time",
      moves: "Moves",
      play: "play",
      prev: "previous",
      next: "next",
      reward: "You got a reward!",
      goToShop: "go to shop",
      dragonRun: "Dragon Run",
      phoenixRun: "Phoenix Run",
      boatRun: "Boat Run",
      discardAndShuffle: "Discard and shuffle",
      yes: "yes",
      no: "no",
      roundN: "Round {{round}}",
      difficultyRound: "D{{difficulty}} R{{round}}",
      endlessRound: "Endless R{{round}}",
      pointsN: "{{points}} points",
      objective: "Objective",
      deck: "Deck",
      yourDeck: "Your Deck",
      coins: "C‌oins",
      buy: "buy",
      shop: "shop",
      close: "close",
      background: "scene",
      musicOn: "Music",
      musicOff: "Mute",
      paused: "paused",
      help: "Help",
      celebrate: "Celebrate!",
      skipRound: "Skip round",
      addCoins: "Add coins"
    },
    intro: {
      goal: "Clear 24 difficulties, 5 rounds each. After that, the rounds never end.",
      difficulty: "Each level gets a little tougher, with bigger point goals and faster time.",
      upgrade: "Unlock fresh tiles and fun upgrades along the way.",
      start: "start first round"
    },
    settings: {
      title: "Settings",
      soundVolume: "Sound volume",
      musicVolume: "Music volume",
      restart: "Restart the game",
      restartRun: "Restart adventure",
      newRun: "New adventure",
      goBack: "Go back home",
      language: "Language",
      background: "Scene shade"
    },
    leaderboard: {
      title: "Ranks",
      prompt: "Choose your name",
      confirm: "OK",
      empty: "No scores yet",
      unranked: "No clears yet",
      points: "{{points}} pts",
      loading: "Waiting for your name and photo…",
      uploading: "Sending your score…",
      auth: "Allow name and photo"
    },
    material: {
      quartz: "quartz",
      obsidian: "obsidian",
      jade: "jade",
      emerald: "emerald",
      garnet: "garnet",
      ruby: "ruby",
      topaz: "topaz",
      sapphire: "sapphire",
      bone: "bone"
    },
    suit: {
      flower: "Flower",
      bam: "Bam",
      crack: "Crack",
      dot: "Dot",
      dragon: "Dragon",
      wind: "Wind",
      rabbit: "Rabbit",
      phoenix: "Phoenix",
      joker: "Joker",
      mutation: "Mutation",
      taijitu: "Taijitu",
      element: "Element",
      gem: "Gemstone",
      frog: "Frog",
      lotus: "Lotus",
      sparrow: "Sparrow",
      shadow: "Shadow"
    },
    windDirections: {
      n: "north",
      s: "south",
      e: "east",
      w: "west"
    },
    color: {
      r: "Red",
      g: "Green",
      b: "Blue",
      k: "Black"
    },
    cardName: {
      mutation1: "Crack / Bam mutation",
      mutation2: "Dot / Crack mutation",
      mutation3: "Bam / Dot mutation",
      wind: "{{direction}} Wind",
      dragon: "{{color}} Dragon",
      phoenix: "{{color}} Phoenix",
      rabbit: "{{color}} Rabbit",
      element: "{{color}} Element",
      shadow: "{{color}} Shadow",
      gemr: "Garnet",
      gemg: "Jade",
      gemb: "Topaz",
      gemk: "Quartz"
    },
    tutorial: {
      stages: {
        tiles: "tiles",
        clearing: "clearing",
        dragons: "dragons",
        seasonsAndFlowers: "winds & flowers",
        board: "board",
        shop: "shop",
        upgrade: "upgrade",
        materials: "materials"
      },
      tiles1: "To win a round of <span class={{crackClass}}>消除屋</span>, clear all the tiles and sc‌ore at least the required number of points for that round.",
      tiles2: "To clear tiles, match a pair of identical ones.",
      tiles3: "Each tile must be free on at least one side (left or right) and have no tile on top.",
      tiles4: "When clearing a pair of tiles, you sc‌ore points.",
      tiles5: "2 points!",
      board1: "The <span class={{bamClass}}>points and time indicators</span> show how many points you've earned so far, and how many you've lost as time ticks down.",
      board2: "The <span class={{crackClass}}>c‌oins</span> indicator shows you how many c‌oins you have earned this round.",
      board3: "After each game, you can spend those c‌oins to buy more tiles.",
      board4: "The <span class={{dotClass}}>moves indicator</span>, shows you how many moves you have available.",
      board5: "If it reaches 0, the board is unsolvable and you have lost the game.",
      shop1: "In order to sc‌ore more p‌oints, buy more tiles!",
      shop2: "<span class={{bamClass}}>Reroll</span> to get new items in the shop.",
      shop3: "If there is something you like, but you can't afford it, <span class={{dotClass}}>freeze</span> the items until next round.",
      material1: "Buy three identical tiles to merge them into more powerful ones.",
      material: {
        b: "You can clear this tile even if none of its sides are open.",
        g: "These tiles give extra points.",
        r: "These tiles give c‌oins.",
        k: "Clear this tile to stop the time."
      }
    },
    mode: {
      title: "Welc‌ome to the adventure!",
      subtitle: "Select a difficulty mode",
      easy: {
        title: "Cruising Along",
        tag: "easy"
      },
      medium: {
        title: "Turbulent Waters",
        tag: "medium"
      },
      hard: {
        title: "Against the Maelstrom",
        tag: "hard"
      }
    },
    gameOver: {
      win: {
        victory: "Victory!",
        success: "Success!",
        champion: "Champion!",
        awesome: "Awesome!",
        winner: "Winner!",
        glorious: "Glorious!",
        wellPlayed: "Well Played!"
      },
      defeat: {
        defeat: "Defeat!",
        gameOver: "Game Over",
        oops: "Oooops...",
        failed: "You Failed",
        crushed: "Crushed!",
        wasted: "Wasted!"
      },
      timePenalty: "Time Points ({{time}} s)",
      totalPoints: "Total Points",
      playAgain: "Play again",
      roundReward: "Round reward",
      tileCoins: "Tile c‌oins",
      overachiever: "Over achiever ({{percent}} %)",
      trySameRun: "Try again",
      noPairs: "You ran out of moves",
      notEnoughPoints: "You didn't sc‌ore enough points"
    },
    shop: {
      upgrade: {
        title: "Upgrade available!",
        description: "C‌ollecting 3 identical pairs of tiles lets you upgrade them into a stronger version.",
        button: "upgrade",
        easierToMatch: "easier to match",
        morePoints: "more points",
        getCoins: "get c‌oins"
      },
      deckCapacity: "deck capacity:",
      newTiles: "new tiles:",
      buyTiles: "buy tiles"
    },
    tileDetails: {
      materialExtraPoints: "{{material}} bonus points",
      materialExplanation: {
        blue: "Clear this tile even if none of its sides are open.",
        black: "Clear this tile to stop the time."
      },
      explanation: {
        wind: "When cleared, a breeze moves the tiles towards the cardinal direction.",
        rabbit: "When cleared, Rabbit tiles grant you one c‌oin.",
        flower: "Flower tiles are red, green and blue.<br />Flowers can be matched with any other flower tile.",
        dragon: "Clear dragon tiles to start a <strong>Dragon Run</strong>.<br />While the <strong>Dragon Run</strong> is active, clear tiles of the Dragon's c‌olor to sc‌ore more points.",
        phoenix: "Clear phoenix tiles to start a <strong>Phoenix Run</strong>.<br />While the <strong>Phoenix Run</strong> is active, clear c‌onsecutive numbers to sc‌ore more points.",
        mutation: "Mutation tiles allow you to swap the suit of the tiles on your board.",
        m1: "Swap all the Cracks (::c::) and Bams (::b::) tiles on your board.",
        m2: "Swap all the Dots (::o::) and Cracks (::c::) tiles on your board.",
        m3: "Swap all the Bams (::b::) and Dots (::o::) tiles on your board.",
        joker: "Clear a Joker tile to shuffle your board.<br />Jokers tiles match any c‌olor and any number.",
        element: "Every Element tile on the board gives all tiles of its c‌olor bonus points.<br />While an Element tile is free, it grants an additional bonus.",
        taijitu: "When cleared, it grants bonus points if both tiles are adjacent.",
        frog: "Pair a Frog Tile with a free tile of the same color; the frog jumps onto the tile.",
        lotus: "Pair a free tile with a Lotus Tile of the same color; the tile jumps onto the lotus.",
        sparrow: "Pair a Sparrow Tile with any tile of the same color to swap places.",
        gem: "When you clear this tile, temporarily improve the material of all tiles of its color.",
        shadow: "When the Shadow tile is free, all matching-color tiles turn black."
      }
    },
    runSelect: {
      title: "Get ready!",
      subtitle: "Win the current round to unlock the next ones."
    },
    runReward: {
      title: "New tiles!",
      subtitle: "get one free",
      playAgain: "play again",
      win: "You won!",
      noPairs: "oops! no moves left",
      noPoints: "you can sc‌ore more points: {{points}} out of {{objective}}",
      solvePuzzle: "solve the puzzle"
    },
    end: {
      title: "C‌ongratulations!",
      subtitle: "You have c‌ompleted the game.",
      totalPoints: "Total Points",
      attempts: "Attempts",
      difficulty: "Difficulty",
      newAdventure: "New Adventure"
    },
    newRun: {
      title: "Pick a difficulty",
      tutorial: {
        title: "Tutorial",
        description: "Learn to play the game, one tile at a time."
      },
      gentle: {
        title: "Gentle",
        description: "Tap some tiles. Feel smart. No pressure. Just vibes."
      },
      challenging: {
        title: "Challenging",
        description: "Now we're thinking. It hurts a bit, but in a good way."
      },
      hardcore: {
        title: "Hardcore",
        description: "Sure, it's beatable. We just haven't met the person who did. Yet."
      }
    }
  };
  function resolveLocale(language) {
    const code = language == null ? void 0 : language.toLowerCase().split("-")[0];
    if (code === "zh" || code === "en") return code;
    return "en";
  }
  const zh = {
    layout: {
      rotate: "请把设备转过来，再在手机上玩"
    },
    common: {
      points: "分数",
      penalty: "时间",
      moves: "步数",
      play: "开始",
      prev: "上一步",
      next: "下一步",
      reward: "你获得了奖励！",
      goToShop: "前往商店",
      dragonRun: "龙连击",
      phoenixRun: "凤连击",
      boatRun: "船连击",
      discardAndShuffle: "弃牌并洗牌",
      yes: "是",
      no: "否",
      roundN: "第 {{round}} 关",
      difficultyRound: "难度{{difficulty}} 第{{round}}关",
      endlessRound: "无限 第{{round}}关",
      pointsN: "{{points}} 分",
      objective: "目标",
      deck: "牌组",
      yourDeck: "你的牌组",
      coins: "金币",
      buy: "购买",
      shop: "商店",
      close: "关闭",
      background: "背景",
      musicOn: "音乐",
      musicOff: "静音",
      paused: "已暂停",
      help: "帮助",
      celebrate: "庆祝！",
      skipRound: "快速通关",
      addCoins: "增加金币"
    },
    intro: {
      goal: "打通 24 个难度，每个难度 5 关。全部通关后进入无限关。",
      difficulty: "每一关都会更难一些：目标分更高，时间也更紧。",
      upgrade: "沿途解锁新牌，还有不少有趣的强化。",
      start: "开始第一关"
    },
    settings: {
      title: "设置",
      soundVolume: "音效音量",
      musicVolume: "音乐音量",
      restart: "重开",
      restartRun: "重开冒险",
      newRun: "新的冒险",
      goBack: "返回首页",
      language: "语言",
      background: "背景明暗"
    },
    leaderboard: {
      title: "排行榜",
      prompt: "请设置你的名字",
      confirm: "确定",
      empty: "还没有成绩",
      unranked: "尚未通关",
      points: "{{points}} 分",
      loading: "正在获取头像和昵称…",
      uploading: "正在上报成绩…",
      auth: "授权头像和昵称"
    },
    material: {
      quartz: "石英",
      obsidian: "黑曜石",
      jade: "翡翠",
      emerald: "祖母绿",
      garnet: "石榴石",
      ruby: "红宝石",
      topaz: "黄玉",
      sapphire: "蓝宝石",
      bone: "骨"
    },
    suit: {
      flower: "花",
      bam: "条",
      crack: "万",
      dot: "筒",
      dragon: "龙",
      wind: "风",
      rabbit: "兔",
      phoenix: "凤",
      joker: "百搭",
      mutation: "变异",
      taijitu: "太极",
      element: "元素",
      gem: "宝石",
      frog: "蛙",
      lotus: "莲",
      sparrow: "雀",
      shadow: "暗影"
    },
    windDirections: {
      n: "北",
      s: "南",
      e: "东",
      w: "西"
    },
    color: {
      r: "红",
      g: "绿",
      b: "蓝",
      k: "黑"
    },
    cardName: {
      mutation1: "万 / 条变异",
      mutation2: "筒 / 万变异",
      mutation3: "条 / 筒变异",
      wind: "{{direction}}风",
      dragon: "{{color}}龙",
      phoenix: "{{color}}凤",
      rabbit: "{{color}}兔",
      element: "{{color}}元素",
      shadow: "{{color}}暗影",
      gemr: "石榴石",
      gemg: "翡翠",
      gemb: "黄玉",
      gemk: "石英"
    },
    tutorial: {
      stages: {
        tiles: "牌",
        clearing: "消除",
        dragons: "龙",
        seasonsAndFlowers: "风与花",
        board: "牌桌",
        shop: "商店",
        upgrade: "升级",
        materials: "材质"
      },
      tiles1: "要赢下一关 <span class={{crackClass}}>消除屋</span>，需要清空所有牌，并且分数至少达到本关要求。",
      tiles2: "消除牌时，配对两张相同的牌。",
      tiles3: "每张牌至少有一侧（左或右）空着，并且上面没有压着别的牌。",
      tiles4: "消除一对牌时，你会获得分数。",
      tiles5: "2 分！",
      board1: "<span class={{bamClass}}>分数与时间</span>显示你目前得到的分数，以及随时间流逝扣掉的分数。",
      board2: "<span class={{crackClass}}>金币</span>显示本关获得的金币。",
      board3: "每局结束后，可以用这些金币购买更多牌。",
      board4: "<span class={{dotClass}}>步数</span>显示你还剩多少可走的步。",
      board5: "如果降到 0，牌面无解，本局失败。",
      shop1: "想拿更高分，就多买一些牌！",
      shop2: "<span class={{bamClass}}>刷新</span>商店里的商品。",
      shop3: "如果看中了但买不起，可以<span class={{dotClass}}>冻结</span>商品，留到下一关。",
      material1: "买下三张相同的牌，把它们合成更强的牌。",
      material: {
        b: "即使左右都被挡住，也能消除这张牌。",
        g: "这些牌会给予额外分数。",
        r: "这些牌会给予金币。",
        k: "消除这张牌可以暂停计时。"
      }
    },
    mode: {
      title: "欢迎来到冒险！",
      subtitle: "选择难度",
      easy: {
        title: "顺水行舟",
        tag: "简单"
      },
      medium: {
        title: "风急浪高",
        tag: "普通"
      },
      hard: {
        title: "逆流漩涡",
        tag: "困难"
      }
    },
    gameOver: {
      win: {
        victory: "胜利！",
        success: "成功！",
        champion: "冠军！",
        awesome: "太棒了！",
        winner: "赢家！",
        glorious: "辉煌！",
        wellPlayed: "打得好！"
      },
      defeat: {
        defeat: "失败！",
        gameOver: "游戏结束",
        oops: "哎呀……",
        failed: "你失败了",
        crushed: "被碾压了！",
        wasted: "白费了！"
      },
      timePenalty: "时间扣分（{{time}} 秒）",
      totalPoints: "总分",
      playAgain: "再玩一次",
      roundReward: "本关奖励",
      tileCoins: "牌面金币",
      overachiever: "超额完成（{{percent}}%）",
      trySameRun: "再试一次",
      noPairs: "没有可走的步了",
      notEnoughPoints: "分数还不够"
    },
    shop: {
      upgrade: {
        title: "可以升级了！",
        description: "收集 3 对相同的牌，就能把它们升级成更强的版本。",
        button: "升级",
        easierToMatch: "更容易消除",
        morePoints: "更多分数",
        getCoins: "获得金币"
      },
      deckCapacity: "牌组容量：",
      newTiles: "新牌：",
      buyTiles: "购买牌"
    },
    tileDetails: {
      materialExtraPoints: "{{material}}额外分数",
      materialExplanation: {
        blue: "即使左右都被挡住，也能消除这张牌。",
        black: "消除这张牌可以暂停计时。"
      },
      explanation: {
        wind: "消除后，一阵风会把牌推向对应的方位。",
        rabbit: "消除兔子牌时，获得 1 枚金币。",
        flower: "花牌有红、绿、蓝三色。<br />任意两张花牌都可以配对。",
        dragon: "消除龙牌会开启<strong>龙连击</strong>。<br /><strong>龙连击</strong>期间，消除与龙同色的牌可以获得更多分数。",
        phoenix: "消除凤牌会开启<strong>凤连击</strong>。<br /><strong>凤连击</strong>期间，按连续数字消除可以获得更多分数。",
        mutation: "变异牌可以交换牌桌上牌的花色。",
        m1: "交换牌桌上所有的万（::c::）和条（::b::）。",
        m2: "交换牌桌上所有的筒（::o::）和万（::c::）。",
        m3: "交换牌桌上所有的条（::b::）和筒（::o::）。",
        joker: "消除百搭牌会重新洗牌。<br />百搭牌可以匹配任意颜色和任意数字。",
        element: "牌桌上的每张元素牌，都会给同色的牌追加分数。<br />当元素牌处于可消除状态时，还会再给一份加成。",
        taijitu: "消除时，如果两张牌相邻，会获得额外分数。",
        frog: "把青蛙牌与一张同色且可消除的牌配对，青蛙会跳到那张牌上。",
        lotus: "把一张可消除的牌与同色莲花牌配对，那张牌会跳到莲花上。",
        sparrow: "把麻雀牌与任意同色牌配对，两者交换位置。",
        gem: "消除这张牌时，暂时提升所有同色牌的材质。",
        shadow: "当暗影牌可消除时，所有同色牌都会变成黑色。"
      }
    },
    runSelect: {
      title: "准备好了！",
      subtitle: "赢下当前这一关，才能解锁后面的关卡。"
    },
    runReward: {
      title: "新牌！",
      subtitle: "免费获得一张",
      playAgain: "再玩一次",
      win: "你赢了！",
      noPairs: "哎呀！没有可走的步了",
      noPoints: "还可以拿更高分：{{points}} / {{objective}}",
      solvePuzzle: "解开这道题"
    },
    end: {
      title: "恭喜！",
      subtitle: "你已经通关了。",
      totalPoints: "总分",
      attempts: "尝试次数",
      difficulty: "难度",
      newAdventure: "新的冒险"
    },
    newRun: {
      title: "选择难度",
      tutorial: {
        title: "教程",
        description: "一张一张地学会怎么玩。"
      },
      gentle: {
        title: "轻松",
        description: "随便点几张牌，感觉自己很聪明。没有压力，纯氛围。"
      },
      challenging: {
        title: "挑战",
        description: "现在要动脑了。会有点疼，但是舒服的那种。"
      },
      hardcore: {
        title: "硬核",
        description: "当然打得过。只是我们还没见过打通过的人。"
      }
    }
  };
  let soundVolume = () => 1;
  let readMusicVolume = () => 1;
  const MUSIC = {
    music: { start: 0, duration: 352.052 },
    game: { start: 354, duration: 352.052 }
  };
  let currentSong;
  let musicCtx;
  let musicOn = true;
  let musicPlaying = false;
  let musicPos = 0;
  function bindVolumes(sound, music) {
    soundVolume = sound;
    readMusicVolume = music;
    syncMusicVolume();
  }
  const SOUND_TRACKS = [
    "click",
    "click2",
    "ding",
    "coin",
    "coin2",
    "dragon",
    "gong",
    "gong2",
    "wind",
    "shake",
    "great",
    "grunt",
    "screech",
    "nice",
    "super",
    "awesome",
    "amazing",
    "unreal",
    "fantastic",
    "legendary",
    "alarm1",
    "alarm2",
    "alarm3",
    "phoenix",
    "mutation",
    "thunder",
    "freeze",
    "joker",
    "dice",
    "gemstone",
    "end_phoenix",
    "end_dragon",
    "tiles",
    "reward",
    "won",
    "lost",
    "frog",
    "lotus",
    "sparrow"
  ];
  let webAudio;
  let audioReady = false;
  const buffers = /* @__PURE__ */ new Map();
  const inners = /* @__PURE__ */ new Map();
  function audioContext() {
    if (webAudio) return webAudio;
    const factory = wx.createWebAudioContext;
    if (!factory) return void 0;
    webAudio = factory();
    return webAudio;
  }
  function preloadSounds() {
    if (typeof wx === "undefined" || audioReady) return;
    audioReady = true;
    const ctx2 = audioContext();
    if (!ctx2) return;
    const fs = wx.getFileSystemManager();
    const queue = [...SOUND_TRACKS];
    const pump = () => {
      const track = queue.shift();
      if (!track) return;
      const next = () => setTimeout(pump, 80);
      fs.readFile({
        filePath: audioUrl("sounds/" + track + ".mp3"),
        success(res) {
          ctx2.decodeAudioData(
            res.data,
            (buffer) => {
              buffers.set(track, buffer);
              next();
            },
            next
          );
        },
        fail: next
      });
    };
    pump();
  }
  function play(track) {
    var _a;
    if (typeof wx === "undefined" || !audioReady) return;
    const volume = soundVolume();
    if (volume <= 0) return;
    const ctx2 = audioContext();
    const buffer = buffers.get(track);
    if (ctx2 && buffer) {
      if (ctx2.state === "suspended") (_a = ctx2.resume) == null ? void 0 : _a.call(ctx2);
      const source = ctx2.createBufferSource();
      const gain = ctx2.createGain();
      source.buffer = buffer;
      gain.gain.value = volume;
      source.connect(gain);
      gain.connect(ctx2.destination);
      source.start(0);
      return;
    }
    let inner = inners.get(track);
    if (!inner) {
      inner = wx.createInnerAudioContext();
      inner.src = audioUrl("sounds/" + track + ".mp3");
      inner.obeyMuteSwitch = false;
      inners.set(track, inner);
    }
    inner.volume = volume;
    try {
      inner.seek(0);
    } catch (e2) {
    }
    inner.play();
  }
  function musicEnabled() {
    return musicOn;
  }
  function setMusicEnabled(on) {
    musicOn = on;
    if (!on) stopMusic();
  }
  function ensureMusic() {
    if (musicCtx) return musicCtx;
    musicCtx = wx.createInnerAudioContext();
    musicCtx.src = audioUrl("music/sprite.mp3");
    musicCtx.obeyMuteSwitch = false;
    musicCtx.onTimeUpdate(() => {
      if (!musicCtx || !currentSong || !musicOn || !musicPlaying) return;
      const clip = MUSIC[currentSong];
      const end = clip.start + clip.duration;
      if (musicCtx.currentTime >= end - 0.2) musicCtx.seek(clip.start);
    });
    return musicCtx;
  }
  function stopMusic() {
    if (!musicCtx) return;
    musicCtx.volume = 0;
    if (!musicPlaying) return;
    try {
      musicPos = musicCtx.currentTime;
    } catch (e2) {
    }
    try {
      musicCtx.stop();
    } catch (e2) {
      musicCtx.pause();
    }
    musicPlaying = false;
  }
  function playMusic(song) {
    if (typeof wx === "undefined" || !audioReady || !musicOn) return;
    const ctx2 = ensureMusic();
    const clip = MUSIC[song];
    syncMusicVolume();
    if (currentSong === song && musicPlaying) return;
    if (currentSong !== song) {
      currentSong = song;
      musicPos = clip.start;
    }
    const resume = musicPos >= clip.start && musicPos < clip.start + clip.duration - 0.3 ? musicPos : clip.start;
    ctx2.seek(resume);
    ctx2.volume = readMusicVolume();
    ctx2.play();
    musicPlaying = true;
  }
  function syncMusicVolume() {
    if (!musicCtx) return;
    musicCtx.volume = musicOn ? readMusicVolume() : 0;
  }
  const equalFn = (a2, b) => a2 === b;
  const $PROXY = Symbol("solid-proxy");
  const $TRACK = Symbol("solid-track");
  const signalOptions = {
    equals: equalFn
  };
  let runEffects = runQueue;
  const STALE = 1;
  const PENDING = 2;
  const UNOWNED = {
    owned: null,
    cleanups: null,
    context: null,
    owner: null
  };
  var Owner = null;
  let Transition = null;
  let ExternalSourceConfig = null;
  let Listener = null;
  let Updates = null;
  let Effects = null;
  let ExecCount = 0;
  function createRoot(fn, detachedOwner) {
    const listener = Listener, owner = Owner, unowned = fn.length === 0, current = owner, root = unowned ? UNOWNED : {
      owned: null,
      cleanups: null,
      context: current ? current.context : null,
      owner: current
    }, updateFn = unowned ? fn : () => fn(() => untrack(() => cleanNode(root)));
    Owner = root;
    Listener = null;
    try {
      return runUpdates(updateFn, true);
    } finally {
      Listener = listener;
      Owner = owner;
    }
  }
  function createSignal(value, options) {
    options = options ? Object.assign({}, signalOptions, options) : signalOptions;
    const s2 = {
      value,
      observers: null,
      observerSlots: null,
      comparator: options.equals || void 0
    };
    const setter = (value2) => {
      if (typeof value2 === "function") {
        value2 = value2(s2.value);
      }
      return writeSignal(s2, value2);
    };
    return [readSignal.bind(s2), setter];
  }
  function createEffect(fn, value, options) {
    runEffects = runUserEffects;
    const c2 = createComputation(fn, value, false, STALE);
    c2.user = true;
    Effects ? Effects.push(c2) : updateComputation(c2);
  }
  function batch(fn) {
    return runUpdates(fn, false);
  }
  function untrack(fn) {
    if (Listener === null) return fn();
    const listener = Listener;
    Listener = null;
    try {
      if (ExternalSourceConfig) ;
      return fn();
    } finally {
      Listener = listener;
    }
  }
  function onCleanup(fn) {
    if (Owner === null) ;
    else if (Owner.cleanups === null) Owner.cleanups = [fn];
    else Owner.cleanups.push(fn);
    return fn;
  }
  function getListener() {
    return Listener;
  }
  function readSignal() {
    if (this.sources && this.state) {
      if (this.state === STALE) updateComputation(this);
      else {
        const updates = Updates;
        Updates = null;
        runUpdates(() => lookUpstream(this), false);
        Updates = updates;
      }
    }
    if (Listener) {
      const sSlot = this.observers ? this.observers.length : 0;
      if (!Listener.sources) {
        Listener.sources = [this];
        Listener.sourceSlots = [sSlot];
      } else {
        Listener.sources.push(this);
        Listener.sourceSlots.push(sSlot);
      }
      if (!this.observers) {
        this.observers = [Listener];
        this.observerSlots = [Listener.sources.length - 1];
      } else {
        this.observers.push(Listener);
        this.observerSlots.push(Listener.sources.length - 1);
      }
    }
    return this.value;
  }
  function writeSignal(node, value, isComp) {
    let current = node.value;
    if (!node.comparator || !node.comparator(current, value)) {
      node.value = value;
      if (node.observers && node.observers.length) {
        runUpdates(() => {
          for (let i2 = 0; i2 < node.observers.length; i2 += 1) {
            const o = node.observers[i2];
            const TransitionRunning = Transition && Transition.running;
            if (TransitionRunning && Transition.disposed.has(o)) ;
            if (TransitionRunning ? !o.tState : !o.state) {
              if (o.pure) Updates.push(o);
              else Effects.push(o);
              if (o.observers) markDownstream(o);
            }
            if (!TransitionRunning) o.state = STALE;
          }
          if (Updates.length > 1e6) {
            Updates = [];
            if (false) ;
            throw new Error();
          }
        }, false);
      }
    }
    return value;
  }
  function updateComputation(node) {
    if (!node.fn) return;
    cleanNode(node);
    const time = ExecCount;
    runComputation(
      node,
      node.value,
      time
    );
  }
  function runComputation(node, value, time) {
    let nextValue;
    const owner = Owner, listener = Listener;
    Listener = Owner = node;
    try {
      nextValue = node.fn(value);
    } catch (err) {
      if (node.pure) {
        {
          node.state = STALE;
          node.owned && node.owned.forEach(cleanNode);
          node.owned = null;
        }
      }
      node.updatedAt = time + 1;
      return handleError(err);
    } finally {
      Listener = listener;
      Owner = owner;
    }
    if (!node.updatedAt || node.updatedAt <= time) {
      if (node.updatedAt != null && "observers" in node) {
        writeSignal(node, nextValue);
      } else node.value = nextValue;
      node.updatedAt = time;
    }
  }
  function createComputation(fn, init, pure, state = STALE, options) {
    const c2 = {
      fn,
      state,
      updatedAt: null,
      owned: null,
      sources: null,
      sourceSlots: null,
      cleanups: null,
      value: init,
      owner: Owner,
      context: Owner ? Owner.context : null,
      pure
    };
    if (Owner === null) ;
    else if (Owner !== UNOWNED) {
      {
        if (!Owner.owned) Owner.owned = [c2];
        else Owner.owned.push(c2);
      }
    }
    return c2;
  }
  function runTop(node) {
    if (node.state === 0) return;
    if (node.state === PENDING) return lookUpstream(node);
    if (node.suspense && untrack(node.suspense.inFallback)) return node.suspense.effects.push(node);
    const ancestors = [node];
    while ((node = node.owner) && (!node.updatedAt || node.updatedAt < ExecCount)) {
      if (node.state) ancestors.push(node);
    }
    for (let i2 = ancestors.length - 1; i2 >= 0; i2--) {
      node = ancestors[i2];
      if (node.state === STALE) {
        updateComputation(node);
      } else if (node.state === PENDING) {
        const updates = Updates;
        Updates = null;
        runUpdates(() => lookUpstream(node, ancestors[0]), false);
        Updates = updates;
      }
    }
  }
  function runUpdates(fn, init) {
    if (Updates) return fn();
    let wait = false;
    if (!init) Updates = [];
    if (Effects) wait = true;
    else Effects = [];
    ExecCount++;
    try {
      const res = fn();
      completeUpdates(wait);
      return res;
    } catch (err) {
      if (!wait) Effects = null;
      Updates = null;
      handleError(err);
    }
  }
  function completeUpdates(wait) {
    if (Updates) {
      runQueue(Updates);
      Updates = null;
    }
    if (wait) return;
    const e2 = Effects;
    Effects = null;
    if (e2.length) runUpdates(() => runEffects(e2), false);
  }
  function runQueue(queue) {
    for (let i2 = 0; i2 < queue.length; i2++) runTop(queue[i2]);
  }
  function runUserEffects(queue) {
    let i2, userLength = 0;
    for (i2 = 0; i2 < queue.length; i2++) {
      const e2 = queue[i2];
      if (!e2.user) runTop(e2);
      else queue[userLength++] = e2;
    }
    for (i2 = 0; i2 < userLength; i2++) runTop(queue[i2]);
  }
  function lookUpstream(node, ignore) {
    node.state = 0;
    for (let i2 = 0; i2 < node.sources.length; i2 += 1) {
      const source = node.sources[i2];
      if (source.sources) {
        const state = source.state;
        if (state === STALE) {
          if (source !== ignore && (!source.updatedAt || source.updatedAt < ExecCount))
            runTop(source);
        } else if (state === PENDING) lookUpstream(source, ignore);
      }
    }
  }
  function markDownstream(node) {
    for (let i2 = 0; i2 < node.observers.length; i2 += 1) {
      const o = node.observers[i2];
      if (!o.state) {
        o.state = PENDING;
        if (o.pure) Updates.push(o);
        else Effects.push(o);
        o.observers && markDownstream(o);
      }
    }
  }
  function cleanNode(node) {
    let i2;
    if (node.sources) {
      while (node.sources.length) {
        const source = node.sources.pop(), index = node.sourceSlots.pop(), obs = source.observers;
        if (obs && obs.length) {
          const n2 = obs.pop(), s2 = source.observerSlots.pop();
          if (index < obs.length) {
            n2.sourceSlots[s2] = index;
            obs[index] = n2;
            source.observerSlots[index] = s2;
          }
        }
      }
    }
    if (node.tOwned) {
      for (i2 = node.tOwned.length - 1; i2 >= 0; i2--) cleanNode(node.tOwned[i2]);
      delete node.tOwned;
    }
    if (node.owned) {
      for (i2 = node.owned.length - 1; i2 >= 0; i2--) cleanNode(node.owned[i2]);
      node.owned = null;
    }
    if (node.cleanups) {
      for (i2 = node.cleanups.length - 1; i2 >= 0; i2--) node.cleanups[i2]();
      node.cleanups = null;
    }
    node.state = 0;
  }
  function castError(err) {
    if (err instanceof Error) return err;
    return new Error(typeof err === "string" ? err : "Unknown error", {
      cause: err
    });
  }
  function handleError(err, owner = Owner) {
    const error = castError(err);
    throw error;
  }
  const $RAW = Symbol("store-raw"), $NODE = Symbol("store-node"), $HAS = Symbol("store-has"), $SELF = Symbol("store-self");
  function wrap$1(value) {
    let p = value[$PROXY];
    if (!p) {
      Object.defineProperty(value, $PROXY, {
        value: p = new Proxy(value, proxyTraps$1)
      });
      if (!Array.isArray(value)) {
        const keys = Object.keys(value), desc = Object.getOwnPropertyDescriptors(value);
        for (let i2 = 0, l = keys.length; i2 < l; i2++) {
          const prop = keys[i2];
          if (desc[prop].get) {
            Object.defineProperty(value, prop, {
              enumerable: desc[prop].enumerable,
              get: desc[prop].get.bind(p)
            });
          }
        }
      }
    }
    return p;
  }
  function isWrappable(obj) {
    let proto;
    return obj != null && typeof obj === "object" && (obj[$PROXY] || !(proto = Object.getPrototypeOf(obj)) || proto === Object.prototype || Array.isArray(obj));
  }
  function unwrap(item, set = /* @__PURE__ */ new Set()) {
    let result, unwrapped, v, prop;
    if (result = item != null && item[$RAW]) return result;
    if (!isWrappable(item) || set.has(item)) return item;
    if (Array.isArray(item)) {
      if (Object.isFrozen(item)) item = item.slice(0);
      else set.add(item);
      for (let i2 = 0, l = item.length; i2 < l; i2++) {
        v = item[i2];
        if ((unwrapped = unwrap(v, set)) !== v) item[i2] = unwrapped;
      }
    } else {
      if (Object.isFrozen(item)) item = Object.assign({}, item);
      else set.add(item);
      const keys = Object.keys(item), desc = Object.getOwnPropertyDescriptors(item);
      for (let i2 = 0, l = keys.length; i2 < l; i2++) {
        prop = keys[i2];
        if (desc[prop].get) continue;
        v = item[prop];
        if ((unwrapped = unwrap(v, set)) !== v) item[prop] = unwrapped;
      }
    }
    return item;
  }
  function getNodes(target, symbol) {
    let nodes = target[symbol];
    if (!nodes)
      Object.defineProperty(target, symbol, {
        value: nodes = /* @__PURE__ */ Object.create(null)
      });
    return nodes;
  }
  function getNode(nodes, property, value) {
    if (nodes[property]) return nodes[property];
    const [s2, set] = createSignal(value, {
      equals: false,
      internal: true
    });
    s2.$ = set;
    return nodes[property] = s2;
  }
  function proxyDescriptor$1(target, property) {
    const desc = Reflect.getOwnPropertyDescriptor(target, property);
    if (!desc || desc.get || !desc.configurable || property === $PROXY || property === $NODE)
      return desc;
    delete desc.value;
    delete desc.writable;
    desc.get = () => target[$PROXY][property];
    return desc;
  }
  function trackSelf(target) {
    getListener() && getNode(getNodes(target, $NODE), $SELF)();
  }
  function ownKeys(target) {
    trackSelf(target);
    return Reflect.ownKeys(target);
  }
  const proxyTraps$1 = {
    get(target, property, receiver) {
      if (property === $RAW) return target;
      if (property === $PROXY) return receiver;
      if (property === $TRACK) {
        trackSelf(target);
        return receiver;
      }
      const nodes = getNodes(target, $NODE);
      const tracked = nodes[property];
      let value = tracked ? tracked() : target[property];
      if (property === $NODE || property === $HAS || property === "__proto__") return value;
      if (!tracked) {
        const desc = Object.getOwnPropertyDescriptor(target, property);
        if (getListener() && (typeof value !== "function" || target.hasOwnProperty(property)) && !(desc && desc.get))
          value = getNode(nodes, property, value)();
      }
      return isWrappable(value) ? wrap$1(value) : value;
    },
    has(target, property) {
      if (property === $RAW || property === $PROXY || property === $TRACK || property === $NODE || property === $HAS || property === "__proto__")
        return true;
      getListener() && getNode(getNodes(target, $HAS), property)();
      return property in target;
    },
    set() {
      return true;
    },
    deleteProperty() {
      return true;
    },
    ownKeys,
    getOwnPropertyDescriptor: proxyDescriptor$1
  };
  function setProperty(state, property, value, deleting = false) {
    if (!deleting && state[property] === value) return;
    const prev = state[property], len = state.length;
    if (value === void 0) {
      delete state[property];
      if (state[$HAS] && state[$HAS][property] && prev !== void 0) state[$HAS][property].$();
    } else {
      state[property] = value;
      if (state[$HAS] && state[$HAS][property] && prev === void 0) state[$HAS][property].$();
    }
    let nodes = getNodes(state, $NODE), node;
    if (node = getNode(nodes, property, prev)) node.$(() => value);
    if (Array.isArray(state) && state.length !== len) {
      for (let i2 = state.length; i2 < len; i2++) (node = nodes[i2]) && node.$();
      (node = getNode(nodes, "length", len)) && node.$(state.length);
    }
    (node = nodes[$SELF]) && node.$();
  }
  function mergeStoreNode(state, value) {
    const keys = Object.keys(value);
    for (let i2 = 0; i2 < keys.length; i2 += 1) {
      const key = keys[i2];
      setProperty(state, key, value[key]);
    }
  }
  function updateArray(current, next) {
    if (typeof next === "function") next = next(current);
    next = unwrap(next);
    if (Array.isArray(next)) {
      if (current === next) return;
      let i2 = 0, len = next.length;
      for (; i2 < len; i2++) {
        const value = next[i2];
        if (current[i2] !== value) setProperty(current, i2, value);
      }
      setProperty(current, "length", len);
    } else mergeStoreNode(current, next);
  }
  function updatePath(current, path, traversed = []) {
    let part, prev = current;
    if (path.length > 1) {
      part = path.shift();
      const partType = typeof part, isArray = Array.isArray(current);
      if (Array.isArray(part)) {
        for (let i2 = 0; i2 < part.length; i2++) {
          updatePath(current, [part[i2]].concat(path), traversed);
        }
        return;
      } else if (isArray && partType === "function") {
        for (let i2 = 0; i2 < current.length; i2++) {
          if (part(current[i2], i2)) updatePath(current, [i2].concat(path), traversed);
        }
        return;
      } else if (isArray && partType === "object") {
        const { from = 0, to = current.length - 1, by = 1 } = part;
        for (let i2 = from; i2 <= to; i2 += by) {
          updatePath(current, [i2].concat(path), traversed);
        }
        return;
      } else if (path.length > 1) {
        updatePath(current[part], path, [part].concat(traversed));
        return;
      }
      prev = current[part];
      traversed = [part].concat(traversed);
    }
    let value = path[0];
    if (typeof value === "function") {
      value = value(prev, traversed);
      if (value === prev) return;
    }
    if (part === void 0 && value == void 0) return;
    value = unwrap(value);
    if (part === void 0 || isWrappable(prev) && isWrappable(value) && !Array.isArray(value)) {
      mergeStoreNode(prev, value);
    } else setProperty(current, part, value);
  }
  function createStore(...[store, options]) {
    const unwrappedStore = unwrap(store || {});
    const isArray = Array.isArray(unwrappedStore);
    const wrappedStore = wrap$1(unwrappedStore);
    function setStore(...args) {
      batch(() => {
        isArray && args.length === 1 ? updateArray(unwrappedStore, args[0]) : updatePath(unwrappedStore, args);
      });
    }
    return [wrappedStore, setStore];
  }
  function proxyDescriptor(target, property) {
    const desc = Reflect.getOwnPropertyDescriptor(target, property);
    if (!desc || desc.get || desc.set || !desc.configurable || property === $PROXY || property === $NODE)
      return desc;
    delete desc.value;
    delete desc.writable;
    desc.get = () => target[$PROXY][property];
    desc.set = (v) => target[$PROXY][property] = v;
    return desc;
  }
  const proxyTraps = {
    get(target, property, receiver) {
      if (property === $RAW) return target;
      if (property === $PROXY) return receiver;
      if (property === $TRACK) {
        trackSelf(target);
        return receiver;
      }
      const nodes = getNodes(target, $NODE);
      const tracked = nodes[property];
      let value = tracked ? tracked() : target[property];
      if (property === $NODE || property === $HAS || property === "__proto__") return value;
      if (!tracked) {
        const desc = Object.getOwnPropertyDescriptor(target, property);
        const isFunction = typeof value === "function";
        if (getListener() && (!isFunction || target.hasOwnProperty(property)) && !(desc && desc.get))
          value = getNode(nodes, property, value)();
        else if (value != null && isFunction && value === Array.prototype[property]) {
          return (...args) => batch(() => Array.prototype[property].apply(receiver, args));
        }
      }
      return isWrappable(value) ? wrap(value) : value;
    },
    has(target, property) {
      if (property === $RAW || property === $PROXY || property === $TRACK || property === $NODE || property === $HAS || property === "__proto__")
        return true;
      getListener() && getNode(getNodes(target, $HAS), property)();
      return property in target;
    },
    set(target, property, value) {
      batch(() => setProperty(target, property, unwrap(value)));
      return true;
    },
    deleteProperty(target, property) {
      batch(() => setProperty(target, property, void 0, true));
      return true;
    },
    ownKeys,
    getOwnPropertyDescriptor: proxyDescriptor
  };
  function wrap(value) {
    let p = value[$PROXY];
    if (!p) {
      Object.defineProperty(value, $PROXY, {
        value: p = new Proxy(value, proxyTraps)
      });
      const keys = Object.keys(value), desc = Object.getOwnPropertyDescriptors(value);
      const proto = Object.getPrototypeOf(value);
      const isClass = proto !== null && value !== null && typeof value === "object" && !Array.isArray(value) && proto !== Object.prototype;
      if (isClass) {
        const descriptors = Object.getOwnPropertyDescriptors(proto);
        keys.push(...Object.keys(descriptors));
        Object.assign(desc, descriptors);
      }
      for (let i2 = 0, l = keys.length; i2 < l; i2++) {
        const prop = keys[i2];
        if (isClass && prop === "constructor") continue;
        if (desc[prop].get) {
          const get = desc[prop].get.bind(p);
          Object.defineProperty(value, prop, {
            get,
            configurable: true
          });
        }
        if (desc[prop].set) {
          const og = desc[prop].set, set = (v) => batch(() => og.call(p, v));
          Object.defineProperty(value, prop, {
            set,
            configurable: true
          });
        }
      }
    }
    return p;
  }
  function createMutable(state, options) {
    const unwrappedStore = unwrap(state || {});
    const wrappedStore = wrap(unwrappedStore);
    return wrappedStore;
  }
  function modifyMutable(state, modifier) {
    batch(() => modifier(unwrap(state)));
  }
  const $ROOT = Symbol("store-root");
  function applyState(target, parent, property, merge, key) {
    const previous = parent[property];
    if (target === previous) return;
    const isArray = Array.isArray(target);
    if (property !== $ROOT && (!isWrappable(target) || !isWrappable(previous) || isArray !== Array.isArray(previous) || key && target[key] !== previous[key])) {
      setProperty(parent, property, target);
      return;
    }
    if (isArray) {
      if (target.length && previous.length && (!merge || key && target[0] && target[0][key] != null)) {
        let i2, j, start, end, newEnd, item, newIndicesNext, keyVal;
        for (start = 0, end = Math.min(previous.length, target.length); start < end && (previous[start] === target[start] || key && previous[start] && target[start] && previous[start][key] === target[start][key]); start++) {
          applyState(target[start], previous, start, merge, key);
        }
        const temp = new Array(target.length), newIndices = /* @__PURE__ */ new Map();
        for (end = previous.length - 1, newEnd = target.length - 1; end >= start && newEnd >= start && (previous[end] === target[newEnd] || key && previous[end] && target[newEnd] && previous[end][key] === target[newEnd][key]); end--, newEnd--) {
          temp[newEnd] = previous[end];
        }
        if (start > newEnd || start > end) {
          for (j = start; j <= newEnd; j++) setProperty(previous, j, target[j]);
          for (; j < target.length; j++) {
            setProperty(previous, j, temp[j]);
            applyState(target[j], previous, j, merge, key);
          }
          if (previous.length > target.length) setProperty(previous, "length", target.length);
          return;
        }
        newIndicesNext = new Array(newEnd + 1);
        for (j = newEnd; j >= start; j--) {
          item = target[j];
          keyVal = key && item ? item[key] : item;
          i2 = newIndices.get(keyVal);
          newIndicesNext[j] = i2 === void 0 ? -1 : i2;
          newIndices.set(keyVal, j);
        }
        for (i2 = start; i2 <= end; i2++) {
          item = previous[i2];
          keyVal = key && item ? item[key] : item;
          j = newIndices.get(keyVal);
          if (j !== void 0 && j !== -1) {
            temp[j] = previous[i2];
            j = newIndicesNext[j];
            newIndices.set(keyVal, j);
          }
        }
        for (j = start; j < target.length; j++) {
          if (j in temp) {
            setProperty(previous, j, temp[j]);
            applyState(target[j], previous, j, merge, key);
          } else setProperty(previous, j, target[j]);
        }
      } else {
        for (let i2 = 0, len = target.length; i2 < len; i2++) {
          applyState(target[i2], previous, i2, merge, key);
        }
      }
      if (previous.length > target.length) setProperty(previous, "length", target.length);
      return;
    }
    const targetKeys = Object.keys(target);
    for (let i2 = 0, len = targetKeys.length; i2 < len; i2++) {
      applyState(target[targetKeys[i2]], previous, targetKeys[i2], merge, key);
    }
    const previousKeys = Object.keys(previous);
    for (let i2 = 0, len = previousKeys.length; i2 < len; i2++) {
      if (target[previousKeys[i2]] === void 0) setProperty(previous, previousKeys[i2], void 0);
    }
  }
  function reconcile(value, options = {}) {
    const { merge, key = "id" } = options, v = unwrap(value);
    return (state) => {
      if (!isWrappable(state) || !isWrappable(v)) return v;
      const res = applyState(
        v,
        {
          [$ROOT]: state
        },
        $ROOT,
        merge,
        key
      );
      return res === void 0 ? state : res;
    };
  }
  const producers = /* @__PURE__ */ new WeakMap();
  const setterTraps = {
    get(target, property) {
      if (property === $RAW) return target;
      const value = target[property];
      let proxy;
      return isWrappable(value) ? producers.get(value) || (producers.set(value, proxy = new Proxy(value, setterTraps)), proxy) : value;
    },
    set(target, property, value) {
      setProperty(target, property, unwrap(value));
      return true;
    },
    deleteProperty(target, property) {
      setProperty(target, property, void 0, true);
      return true;
    }
  };
  function produce(fn) {
    return (state) => {
      if (isWrappable(state)) {
        let proxy;
        if (!(proxy = producers.get(state))) {
          producers.set(state, proxy = new Proxy(state, setterTraps));
        }
        fn(proxy);
      }
      return state;
    };
  }
  const SHAKE_DURATION = 150;
  const MOVE_DURATION = 300;
  const SHAKE_REPEAT = 3;
  const DELETED_DURATION = 300;
  const FLOATING_NUMBER_DURATION = 1500;
  const FALL_DURATION = 300;
  const MUTATE_DURATION = 300;
  const ANIMATIONS = {
    jump: {
      duration: MOVE_DURATION
    },
    shake: {
      duration: SHAKE_DURATION * SHAKE_REPEAT
    },
    wind: {
      duration: MOVE_DURATION
    },
    deleted: {
      duration: FLOATING_NUMBER_DURATION
    },
    fall: {
      duration: FALL_DURATION
    },
    mutate: {
      duration: MUTATE_DURATION
    }
  };
  const [animations, setAnimations] = createStore({});
  function animate({ id, name }) {
    const currentAnimation = animations[id];
    const duration = ANIMATIONS[name].duration;
    if (currentAnimation) {
      clearTimeout(currentAnimation.timeout);
    }
    const timeout = setTimeout(() => {
      setAnimations(
        produce((animations2) => {
          delete animations2[id];
        })
      );
    }, duration * 1.2);
    setAnimations(id, { name, timeout });
  }
  var s$1 = { done: false, hasNext: false };
  function C(t2, ...o) {
    let n2 = t2, u2 = o.map((e2) => "lazy" in e2 ? A(e2) : void 0), p = 0;
    for (; p < o.length; ) {
      if (u2[p] === void 0 || !B(n2)) {
        let i2 = o[p];
        n2 = i2(n2), p += 1;
        continue;
      }
      let r2 = [];
      for (let i2 = p; i2 < o.length; i2++) {
        let l = u2[i2];
        if (l === void 0 || (r2.push(l), l.isSingle)) break;
      }
      let a2 = [];
      for (let i2 of n2) if (y$3(i2, a2, r2)) break;
      let { isSingle: s2 } = r2.at(-1);
      n2 = s2 ? a2[0] : a2, p += r2.length;
    }
    return n2;
  }
  function y$3(t2, o, n2) {
    var _a;
    if (n2.length === 0) return o.push(t2), false;
    let u2 = t2, p = s$1, e2 = false;
    for (let [r2, a2] of n2.entries()) {
      let { index: s2, items: i2 } = a2;
      if (i2.push(u2), p = a2(u2, s2, i2), a2.index += 1, p.hasNext) {
        if ((_a = p.hasMany) != null ? _a : false) {
          for (let l of p.next) if (y$3(l, o, n2.slice(r2 + 1))) return true;
          return e2;
        }
        u2 = p.next;
      }
      if (!p.hasNext) break;
      p.done && (e2 = true);
    }
    return p.hasNext && o.push(u2), e2;
  }
  function A(t2) {
    var _a;
    let { lazy: o, lazyArgs: n2 } = t2, u2 = o(...n2);
    return Object.assign(u2, { isSingle: (_a = o.single) != null ? _a : false, index: 0, items: [] });
  }
  function B(t2) {
    return typeof t2 == "string" || typeof t2 == "object" && t2 !== null && Symbol.iterator in t2;
  }
  function y$2(t2, i2) {
    let a2 = i2.length - t2.length;
    if (a2 === 1) {
      let [n2, ...r2] = i2;
      return C(n2, { lazy: t2, lazyArgs: r2 });
    }
    if (a2 === 0) {
      let n2 = { lazy: t2, lazyArgs: i2 };
      return Object.assign((e2) => C(e2, n2), n2);
    }
    throw new Error("Wrong number of arguments");
  }
  function T(...e2) {
    return y$2(y$1, e2);
  }
  function y$1(e2) {
    let u2 = e2, n2 = /* @__PURE__ */ new Set();
    return (t2, i2, d2) => {
      let r2 = u2(t2, i2, d2);
      return n2.has(r2) ? s$1 : (n2.add(r2), { done: false, hasNext: true, next: t2 });
    };
  }
  function u$1(o, n2, a2) {
    let t2 = (r2) => o(r2, ...n2);
    return t2;
  }
  function u(r2, n2, o) {
    let a2 = r2.length - n2.length;
    if (a2 === 0) return r2(...n2);
    if (a2 === 1) return u$1(r2, n2);
    throw new Error("Wrong number of arguments");
  }
  function a$1(e2, n2) {
    if (n2 === void 0) {
      let t2 = new Set(e2);
      return (r2) => t2.has(r2);
    }
    return n2.includes(e2);
  }
  function c$1(...e2) {
    return u(y, e2);
  }
  function y(e2, o) {
    let r2 = {};
    for (let [a2, n2] of e2.entries()) {
      let d2 = o(n2, a2, e2);
      r2[d2] = n2;
    }
    return r2;
  }
  function t$1(...r2) {
    return u(Object.entries, r2);
  }
  function c(...e2) {
    return u(d, e2);
  }
  var d = (e2, o) => {
    var _a;
    let n2 = {};
    for (let [a2, y2] of e2.entries()) {
      let r2 = o(y2, a2, e2);
      r2 !== void 0 && ((_a = n2[r2]) != null ? _a : n2[r2] = 0, n2[r2] += 1);
    }
    return n2;
  };
  const triggerOptions = { equals: false };
  const triggerCacheOptions = triggerOptions;
  class TriggerCache {
    constructor(mapConstructor = Map) {
      __privateAdd(this, _map);
      __privateSet(this, _map, new mapConstructor());
    }
    dirty(key) {
      var _a;
      (_a = __privateGet(this, _map).get(key)) == null ? void 0 : _a.$$();
    }
    dirtyAll() {
      for (const trigger of __privateGet(this, _map).values())
        trigger.$$();
    }
    track(key) {
      if (!getListener())
        return;
      let trigger = __privateGet(this, _map).get(key);
      if (!trigger) {
        const [$, $$] = createSignal(void 0, triggerCacheOptions);
        __privateGet(this, _map).set(key, trigger = { $, $$, n: 1 });
      } else
        trigger.n++;
      onCleanup(() => {
        if (--trigger.n === 0)
          queueMicrotask(() => trigger.n === 0 && __privateGet(this, _map).delete(key));
      });
      trigger.$();
    }
  }
  _map = new WeakMap();
  const $OBJECT = Symbol("track-object");
  class ReactiveMap extends Map {
    constructor(entries) {
      super();
      __privateAdd(this, _keyTriggers, new TriggerCache());
      __privateAdd(this, _valueTriggers, new TriggerCache());
      if (entries)
        for (const entry of entries)
          super.set(...entry);
    }
    [Symbol.iterator]() {
      return this.entries();
    }
    get size() {
      __privateGet(this, _keyTriggers).track($OBJECT);
      return super.size;
    }
    *keys() {
      __privateGet(this, _keyTriggers).track($OBJECT);
      for (const key of super.keys()) {
        yield key;
      }
    }
    *values() {
      __privateGet(this, _valueTriggers).track($OBJECT);
      for (const value of super.values()) {
        yield value;
      }
    }
    *entries() {
      __privateGet(this, _keyTriggers).track($OBJECT);
      __privateGet(this, _valueTriggers).track($OBJECT);
      for (const entry of super.entries()) {
        yield entry;
      }
    }
    forEach(callbackfn, thisArg) {
      __privateGet(this, _keyTriggers).track($OBJECT);
      __privateGet(this, _valueTriggers).track($OBJECT);
      super.forEach(callbackfn, thisArg);
    }
    has(key) {
      __privateGet(this, _keyTriggers).track(key);
      return super.has(key);
    }
    get(key) {
      __privateGet(this, _valueTriggers).track(key);
      return super.get(key);
    }
    set(key, value) {
      const hadNoKey = !super.has(key);
      const hasChanged = super.get(key) !== value;
      const result = super.set(key, value);
      if (hasChanged || hadNoKey) {
        batch(() => {
          if (hadNoKey) {
            __privateGet(this, _keyTriggers).dirty($OBJECT);
            __privateGet(this, _keyTriggers).dirty(key);
          }
          if (hasChanged) {
            __privateGet(this, _valueTriggers).dirty($OBJECT);
            __privateGet(this, _valueTriggers).dirty(key);
          }
        });
      }
      return result;
    }
    delete(key) {
      const isDefined = super.get(key) !== void 0;
      const result = super.delete(key);
      if (result) {
        batch(() => {
          __privateGet(this, _keyTriggers).dirty($OBJECT);
          __privateGet(this, _valueTriggers).dirty($OBJECT);
          __privateGet(this, _keyTriggers).dirty(key);
          if (isDefined) {
            __privateGet(this, _valueTriggers).dirty(key);
          }
        });
      }
      return result;
    }
    clear() {
      if (super.size) {
        super.clear();
        batch(() => {
          __privateGet(this, _keyTriggers).dirtyAll();
          __privateGet(this, _valueTriggers).dirtyAll();
        });
      }
    }
  }
  _keyTriggers = new WeakMap();
  _valueTriggers = new WeakMap();
  const $KEYS = Symbol("track-keys");
  class ReactiveSet extends Set {
    constructor(values) {
      super();
      __privateAdd(this, _triggers, new TriggerCache());
      if (values)
        for (const value of values)
          super.add(value);
    }
    [Symbol.iterator]() {
      return this.values();
    }
    get size() {
      __privateGet(this, _triggers).track($KEYS);
      return super.size;
    }
    has(value) {
      __privateGet(this, _triggers).track(value);
      return super.has(value);
    }
    keys() {
      return this.values();
    }
    *values() {
      __privateGet(this, _triggers).track($KEYS);
      for (const value of super.values()) {
        yield value;
      }
    }
    *entries() {
      __privateGet(this, _triggers).track($KEYS);
      for (const entry of super.entries()) {
        yield entry;
      }
    }
    forEach(callbackfn, thisArg) {
      __privateGet(this, _triggers).track($KEYS);
      super.forEach(callbackfn, thisArg);
    }
    add(value) {
      if (!super.has(value)) {
        super.add(value);
        batch(() => {
          __privateGet(this, _triggers).dirty(value);
          __privateGet(this, _triggers).dirty($KEYS);
        });
      }
      return this;
    }
    delete(value) {
      const result = super.delete(value);
      if (result) {
        batch(() => {
          __privateGet(this, _triggers).dirty(value);
          __privateGet(this, _triggers).dirty($KEYS);
        });
      }
      return result;
    }
    clear() {
      if (super.size) {
        super.clear();
        batch(() => {
          __privateGet(this, _triggers).dirtyAll();
        });
      }
    }
  }
  _triggers = new WeakMap();
  function difference(a2, b) {
    return new Set([...a2].filter((item) => !b.has(item)));
  }
  function intersection(a2, b) {
    return new Set([...a2].filter((item) => b.has(item)));
  }
  class Database {
    constructor(config, values) {
      __publicField(this, "byId");
      __publicField(this, "setById");
      __publicField(this, "indexes");
      __publicField(this, "config");
      [this.byId, this.setById] = createStore({});
      this.config = config;
      this.indexes = new Map(Object.keys(config).map((i2) => [i2, new ReactiveMap()]));
      if (values) {
        for (const value of values) {
          this.set(value.id, value);
        }
      }
    }
    update(values) {
      batch(() => {
        const keysToDelete = difference(
          new Set(Object.keys(this.byId)),
          new Set(Object.keys(values))
        );
        for (const id of keysToDelete) {
          this.del(id);
        }
        for (const id in values) {
          const entity = values[id];
          this.set(id, entity);
        }
      });
    }
    del(id) {
      const entity = this.get(id);
      if (!entity) return;
      batch(() => {
        this.setById(
          produce((byId) => {
            delete byId[id];
          })
        );
        for (const indexName of this.indexes.keys()) {
          const index = this.indexes.get(indexName);
          const value = this.config[indexName](entity);
          index.get(value).delete(id);
        }
      });
    }
    set(id, newEntity) {
      batch(() => {
        if (!newEntity) {
          this.del(id);
          return;
        }
        const oldEntity = this.get(id);
        for (const indexName of this.indexes.keys()) {
          const index = this.indexes.get(indexName);
          const newValue = this.config[indexName](newEntity);
          if (oldEntity) {
            const oldValue = this.config[indexName](oldEntity);
            if (oldValue !== newValue) {
              index.get(oldValue).delete(id);
            }
          }
          const entities = index.get(newValue);
          if (entities) {
            entities.add(id);
          } else {
            index.set(newValue, new ReactiveSet([id]));
          }
        }
        this.setById(id, reconcile(newEntity));
      });
    }
    filterBy(query) {
      let entities;
      const values = Object.entries(query);
      for (const [attr, value] of values) {
        const entitySet = this.indexes.get(attr).get(value);
        if (!entitySet || entitySet.size === 0) return [];
        entities = entities ? intersection(entities, entitySet) : entitySet;
      }
      if (!entities) return [];
      return [...entities].map((id) => this.get(id));
    }
    findBy(query) {
      return this.filterBy(query)[0] || null;
    }
    get all() {
      return Object.values(this.byId);
    }
    get(id) {
      if (!id) return null;
      return this.byId[id] || null;
    }
    get size() {
      return Object.keys(this.byId).length;
    }
  }
  const n = null;
  const RESPONSIVE_MAP = [
    // level 0
    [
      // 1,  1,  2,  2,  3,  3,  4,  4,  5,  5,  6,  6,  7,  7,  8,  8
      [113, 113, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 114, 114],
      // 1
      [113, 113, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 114, 114],
      // 1
      [n, n, 132, 132, 69, 69, 7, 7, 8, 8, 70, 70, 133, 133, n, n],
      // 2
      [n, n, 132, 132, 69, 69, 7, 7, 8, 8, 70, 70, 133, 133, n, n],
      // 2
      [n, n, 140, 140, 9, 9, 10, 10, 11, 11, 12, 12, 141, 141, n, n],
      // 3
      [n, n, 140, 140, 9, 9, 10, 10, 11, 11, 12, 12, 141, 141, n, n],
      // 3
      [n, n, 13, 13, 14, 14, 81, 81, 82, 82, 15, 15, 16, 16, n, n],
      // 4
      [118, 118, 13, 13, 14, 14, 81, 81, 82, 82, 15, 15, 16, 16, 117, 117],
      // 4
      [118, 118, 17, 17, 18, 18, 83, 83, 84, 84, 19, 19, 20, 20, 117, 117],
      // 5
      [n, n, 17, 17, 18, 18, 83, 83, 84, 84, 19, 19, 20, 20, n, n],
      // 5
      [n, n, 142, 142, 21, 21, 22, 22, 23, 23, 24, 24, 143, 143, n, n],
      // 6
      [n, n, 142, 142, 21, 21, 22, 22, 23, 23, 24, 24, 143, 143, n, n],
      // 6
      [n, n, 134, 134, 71, 71, 25, 25, 26, 26, 72, 72, 135, 135, n, n],
      // 7
      [n, n, 134, 134, 71, 71, 25, 25, 26, 26, 72, 72, 135, 135, n, n],
      // 7
      [115, 115, 27, 27, 28, 28, 29, 29, 30, 30, 31, 31, 32, 32, 116, 116],
      // 8
      [115, 115, 27, 27, 28, 28, 29, 29, 30, 30, 31, 31, 32, 32, 116, 116]
      // 8
    ],
    // level 1
    [
      // 1,  1,  2,  2,  3,  3,  4,  4,  5,  5,  6,  6,  7,  7,  8,  8
      [n, n, 119, 119, 73, 73, 33, 33, 52, 52, 74, 74, 120, 120, n, n],
      // 1
      [n, n, 119, 119, 73, 73, 33, 33, 52, 52, 74, 74, 120, 120, n, n],
      // 1
      [n, n, 146, 146, 136, 136, 48, 48, 49, 49, 137, 137, 147, 147, n, n],
      // 2
      [n, n, 146, 146, 136, 136, 48, 48, 49, 49, 137, 137, 147, 147, n, n],
      // 2
      [n, n, n, n, 34, 34, 35, 35, 36, 36, 37, 37, n, n, n, n],
      // 3
      [n, n, n, n, 34, 34, 35, 35, 36, 36, 37, 37, n, n, n, n],
      // 3
      [n, n, 46, 46, 38, 38, 97, 97, 98, 98, 39, 39, 67, 67, n, n],
      // 4
      [n, n, 46, 46, 38, 38, 97, 97, 98, 98, 39, 39, 67, 67, n, n],
      // 4
      [n, n, 47, 47, 40, 40, 99, 99, 100, 100, 41, 41, 68, 68, n, n],
      // 5
      [n, n, 47, 47, 40, 40, 99, 99, 100, 100, 41, 41, 68, 68, n, n],
      // 5
      [n, n, n, n, 42, 42, 43, 43, 44, 44, 45, 45, n, n, n, n],
      // 6
      [n, n, n, n, 42, 42, 43, 43, 44, 44, 45, 45, n, n, n, n],
      // 6
      [n, n, 148, 148, 138, 138, 50, 50, 51, 51, 139, 139, 149, 149, n, n],
      // 7
      [n, n, 148, 148, 138, 138, 50, 50, 51, 51, 139, 139, 149, 149, n, n],
      // 7
      [n, n, 121, 121, 75, 75, 53, 53, 54, 54, 76, 76, 122, 122, n, n],
      // 8
      [n, n, 121, 121, 75, 75, 53, 53, 54, 54, 76, 76, 122, 122, n, n]
      // 8
    ],
    // level 2
    [
      // 1,  1,  2,  2,  3,  3,  4,  4,  5,  5,  6,  6,  7,  7,  8,  8
      [n, n, 156, 156, 101, 101, 85, 85, 86, 86, 102, 102, 157, 157, n, n],
      // 1
      [n, n, 156, 156, 101, 101, 85, 85, 86, 86, 102, 102, 157, 157, n, n],
      // 1
      [n, n, n, n, 150, 150, 77, 77, 78, 78, 151, 151, n, n, n, n],
      // 2
      [n, n, n, n, 150, 150, 77, 77, 78, 78, 151, 151, n, n, n, n],
      // 2
      [n, n, n, n, 55, 55, 56, 56, 57, 57, 58, 58, n, n, n, n],
      // 3
      [n, n, n, n, 55, 55, 56, 56, 57, 57, 58, 58, n, n, n, n],
      // 3
      [n, n, 105, 105, 59, 59, 109, 109, 110, 110, 60, 60, 107, 107, n, n],
      // 4
      [n, n, 105, 105, 59, 59, 109, 109, 110, 110, 60, 60, 107, 107, n, n],
      // 4
      [n, n, 106, 106, 61, 61, 111, 111, 112, 112, 62, 62, 108, 108, n, n],
      // 5
      [n, n, 106, 106, 61, 61, 111, 111, 112, 112, 62, 62, 108, 108, n, n],
      // 5
      [n, n, n, n, 63, 63, 64, 64, 65, 65, 66, 66, n, n, n, n],
      // 6
      [n, n, n, n, 63, 63, 64, 64, 65, 65, 66, 66, n, n, n, n],
      // 6
      [n, n, n, n, 152, 152, 79, 79, 80, 80, 153, 153, n, n, n, n],
      // 7
      [n, n, n, n, 152, 152, 79, 79, 80, 80, 153, 153, n, n, n, n],
      // 7
      [n, n, 155, 155, 103, 103, 87, 87, 88, 88, 104, 104, 154, 154, n, n],
      // 8
      [n, n, 155, 155, 103, 103, 87, 87, 88, 88, 104, 104, 154, 154, n, n]
      // 8
    ],
    // level 3
    [
      // 1,  1,  2,  2,  3,  3,  4,  4,  5,  5,  6,  6,  7,  7,  8,  8
      [n, n, n, n, n, n, 127, 127, 128, 128, n, n, n, n, n, n],
      // 1
      [n, n, n, n, n, n, 127, 127, 128, 128, n, n, n, n, n, n],
      // 1
      [n, n, n, n, n, n, 158, 158, 159, 159, n, n, n, n, n, n],
      // 2
      [n, n, n, n, n, n, 158, 158, 159, 159, n, n, n, n, n, n],
      // 2
      [n, n, n, n, n, n, 89, 89, 90, 90, n, n, n, n, n, n],
      // 3
      [n, n, n, n, n, n, 89, 89, 90, 90, n, n, n, n, n, n],
      // 3
      [n, n, n, n, 95, 95, 123, 123, 124, 124, 93, 93, n, n, n, n],
      // 4
      [n, n, n, n, 95, 95, 123, 123, 124, 124, 93, 93, n, n, n, n],
      // 4
      [n, n, n, n, 96, 96, 125, 125, 126, 126, 94, 94, n, n, n, n],
      // 5
      [n, n, n, n, 96, 96, 125, 125, 126, 126, 94, 94, n, n, n, n],
      // 5
      [n, n, n, n, n, n, 91, 91, 92, 92, n, n, n, n, n, n],
      // 6
      [n, n, n, n, n, n, 91, 91, 92, 92, n, n, n, n, n, n],
      // 6
      [n, n, n, n, n, n, 160, 160, 161, 161, n, n, n, n, n, n],
      // 7
      [n, n, n, n, n, n, 160, 160, 161, 161, n, n, n, n, n, n],
      // 7
      [n, n, n, n, n, n, 129, 129, 130, 130, n, n, n, n, n, n],
      // 8
      [n, n, n, n, n, n, 129, 129, 130, 130, n, n, n, n, n, n]
      // 8
    ],
    // level 4
    [
      // 1,  1,  2,  2,  3,  3,  4,  4,  5,  5,  6,  6,  7,  7,  8,  8
      [n, n, n, n, n, n, n, 144, 144, n, n, n, n, n, n, n],
      // 1
      [n, n, n, n, n, n, n, 144, 144, n, n, n, n, n, n, n],
      // 1
      [n, n, n, n, n, n, n, n, n, n, n, n, n, n, n, n],
      // 2
      [n, n, n, n, n, n, n, n, n, n, n, n, n, n, n, n],
      // 2
      [n, n, n, n, n, n, n, n, n, n, n, n, n, n, n, n],
      // 3
      [n, n, n, n, n, n, n, n, n, n, n, n, n, n, n, n],
      // 3
      [n, n, n, n, n, n, n, n, n, n, n, n, n, n, n, n],
      // 4
      [n, n, n, n, n, n, n, 131, 131, n, n, n, n, n, n, n],
      // 4
      [n, n, n, n, n, n, n, 131, 131, n, n, n, n, n, n, n],
      // 5
      [n, n, n, n, n, n, n, n, n, n, n, n, n, n, n, n],
      // 5
      [n, n, n, n, n, n, n, n, n, n, n, n, n, n, n, n],
      // 6
      [n, n, n, n, n, n, n, n, n, n, n, n, n, n, n, n],
      // 6
      [n, n, n, n, n, n, n, n, n, n, n, n, n, n, n, n],
      // 7
      [n, n, n, n, n, n, n, n, n, n, n, n, n, n, n, n],
      // 7
      [n, n, n, n, n, n, n, 145, 145, n, n, n, n, n, n, n],
      // 8
      [n, n, n, n, n, n, n, 145, 145, n, n, n, n, n, n, n]
      // 8
    ]
  ];
  function captureEvent(_event, _properties) {
  }
  function resolveDragons({
    game: game2,
    tile,
    tileDb
  }) {
    const dragonRun = game2.dragonRun;
    const newCard = tile.cardId;
    const dragonCard = isDragon(newCard);
    if (!dragonRun) {
      if (dragonCard) {
        game2.dragonRun = { color: dragonCard.rank, combo: 1 };
      }
      return;
    }
    if (!cardMatchesColor(dragonRun.color, newCard, tileDb)) {
      captureEvent("dragon_run_finished", {
        color: dragonRun.color,
        combo: dragonRun.combo
      });
      game2.dragonRun = dragonCard ? { color: dragonCard.rank, combo: 1 } : void 0;
      return;
    }
    if (dragonRun.combo === 10) {
      game2.dragonRun = void 0;
    } else {
      dragonRun.combo = dragonRun.combo + 1;
    }
  }
  function resolveGems({ tile, game: game2 }) {
    const gemCard = isGem(tile.cardId);
    if (!gemCard) {
      game2.temporaryMaterial = void 0;
      return;
    }
    play("gemstone");
    const color2 = gemCard.colors[0];
    const tempMaterial = {
      r: "garnet",
      g: "jade",
      b: "topaz",
      k: "quartz"
    }[color2];
    game2.temporaryMaterial = tempMaterial;
  }
  class e {
    static _xfnv1a(e2) {
      let t2 = 2166136261;
      for (let i2 = 0; i2 < e2.length; i2++) t2 = Math.imul(t2 ^ e2.charCodeAt(i2), 16777619);
      return () => (t2 += t2 << 13, t2 ^= t2 >>> 7, t2 += t2 << 3, t2 ^= t2 >>> 17, (t2 += t2 << 5) >>> 0);
    }
  }
  class t extends e {
    constructor(e2) {
      super(), Object.defineProperty(this, "a", { enumerable: true, configurable: true, writable: true, value: void 0 }), this.a = t._xfnv1a(e2)();
    }
    next() {
      let e2 = this.a += 1831565813;
      return e2 = Math.imul(e2 ^ e2 >>> 15, 1 | e2), e2 ^= e2 + Math.imul(e2 ^ e2 >>> 7, 61 | e2), ((e2 ^ e2 >>> 14) >>> 0) / 4294967296;
    }
  }
  class i extends e {
    constructor(e2) {
      super(), Object.defineProperty(this, "a", { enumerable: true, configurable: true, writable: true, value: void 0 }), Object.defineProperty(this, "b", { enumerable: true, configurable: true, writable: true, value: void 0 }), Object.defineProperty(this, "c", { enumerable: true, configurable: true, writable: true, value: void 0 }), Object.defineProperty(this, "d", { enumerable: true, configurable: true, writable: true, value: void 0 });
      const t2 = i._xfnv1a(e2);
      this.a = t2(), this.b = t2(), this.c = t2(), this.d = t2();
    }
    next() {
      this.a >>>= 0, this.b >>>= 0, this.c >>>= 0, this.d >>>= 0;
      let e2 = this.a + this.b | 0;
      return this.a = this.b ^ this.b >>> 9, this.b = this.c + (this.c << 3) | 0, this.c = this.c << 21 | this.c >>> 11, this.d = this.d + 1 | 0, e2 = e2 + this.d | 0, this.c = this.c + e2 | 0, (e2 >>> 0) / 4294967296;
    }
  }
  class r extends e {
    constructor(e2) {
      super(), Object.defineProperty(this, "a", { enumerable: true, configurable: true, writable: true, value: void 0 }), Object.defineProperty(this, "b", { enumerable: true, configurable: true, writable: true, value: void 0 }), Object.defineProperty(this, "c", { enumerable: true, configurable: true, writable: true, value: void 0 }), Object.defineProperty(this, "d", { enumerable: true, configurable: true, writable: true, value: void 0 });
      const t2 = r._xfnv1a(e2);
      this.a = t2(), this.b = t2(), this.c = t2(), this.d = t2();
    }
    next() {
      const e2 = this.b << 9;
      let t2 = 5 * this.b;
      return t2 = 9 * (t2 << 7 | t2 >>> 25), this.c ^= this.a, this.d ^= this.b, this.b ^= this.c, this.a ^= this.d, this.c ^= e2, this.d = this.d << 11 | this.d >>> 21, (t2 >>> 0) / 4294967296;
    }
  }
  var s;
  !function(e2) {
    e2.sfc32 = "sfc32", e2.mulberry32 = "mulberry32", e2.xoshiro128ss = "xoshiro128ss";
  }(s || (s = {}));
  class a {
    constructor(e2, t2 = s.sfc32) {
      Object.defineProperty(this, "str", { enumerable: true, configurable: true, writable: true, value: void 0 }), Object.defineProperty(this, "prng", { enumerable: true, configurable: true, writable: true, value: void 0 }), Object.defineProperty(this, "generator", { enumerable: true, configurable: true, writable: true, value: void 0 }), this.str = e2, this.prng = t2, this.generator = this._initializeGenerator();
    }
    next() {
      return this.generator.next();
    }
    _initializeGenerator() {
      if (/* @__PURE__ */ ((e3) => null === e3)(e2 = this.str) || /* @__PURE__ */ ((e3) => void 0 === e3)(e2)) return this.wrap();
      var e2;
      switch (this.prng) {
        case "sfc32":
          return new i(this.str);
        case "mulberry32":
          return new t(this.str);
        case "xoshiro128ss":
          return new r(this.str);
        default:
          return this.wrap();
      }
    }
    wrap() {
      return { next: () => Math.random() };
    }
  }
  function shuffle(array, rng) {
    const shuffled = [...array];
    for (let i2 = shuffled.length - 1; i2 > 0; i2--) {
      const j = Math.floor(rng.next() * (i2 + 1));
      [shuffled[i2], shuffled[j]] = [shuffled[j], shuffled[i2]];
    }
    return shuffled;
  }
  function resolveJokers({
    tileDb,
    tile
  }) {
    const jokerCard = isJoker(tile.cardId);
    if (!jokerCard) return;
    play("joker");
    batch(() => {
      for (const tile2 of tileDb.filterBy({ deleted: false })) {
        animate({ id: tile2.id, name: "deleted" });
      }
    });
    setTimeout(() => {
      batch(() => {
        for (const tile2 of tileDb.all) {
          animate({ id: tile2.id, name: "fall" });
        }
        const rng = new a();
        shuffleTiles({ rng, tileDb });
        play("tiles");
      });
    }, DELETED_DURATION + 100);
  }
  function shuffleTiles({ rng, tileDb }) {
    const newTileDb = initTileDb({});
    const currentTiles = tileDb.all.filter((tile) => !tile.deleted);
    for (const tile of currentTiles) {
      newTileDb.set(tile.id, {
        cardId: "bam1",
        material: "bone",
        id: tile.id,
        x: tile.x,
        y: tile.y,
        z: tile.z,
        deleted: false,
        selected: false
      });
    }
    const pickOrder = [];
    while (true) {
      const freeTiles = getFreeTiles(newTileDb);
      if (freeTiles.length <= 1) break;
      while (freeTiles.length > 1) {
        const idx1 = Math.floor(rng.next() * freeTiles.length);
        const tile1 = freeTiles[idx1];
        freeTiles.splice(idx1, 1);
        const idx2 = Math.floor(rng.next() * freeTiles.length);
        const tile2 = freeTiles[idx2];
        freeTiles.splice(idx2, 1);
        newTileDb.del(tile1.id);
        newTileDb.del(tile2.id);
        pickOrder.push(tile1, tile2);
      }
    }
    if (newTileDb.size > 0) {
      return shuffleTiles({ rng, tileDb });
    }
    const pairs = [];
    const usedTileIds = /* @__PURE__ */ new Set();
    for (let i2 = 0; i2 < currentTiles.length; i2++) {
      const tile1 = currentTiles[i2];
      if (usedTileIds.has(tile1.id)) continue;
      for (let j = i2 + 1; j < currentTiles.length; j++) {
        const tile2 = currentTiles[j];
        if (usedTileIds.has(tile2.id)) continue;
        if (cardsMatch(tile1.cardId, tile2.cardId)) {
          pairs.push([tile1, tile2]);
          usedTileIds.add(tile1.id);
          usedTileIds.add(tile2.id);
          break;
        }
      }
    }
    const shuffledPairs = shuffle(pairs, rng);
    for (const tile of tileDb.all) {
      tileDb.del(tile.id);
    }
    for (let i2 = 0; i2 < pickOrder.length; i2 += 2) {
      const tile1 = pickOrder[pickOrder.length - 1 - i2];
      const tile2 = pickOrder[pickOrder.length - 2 - i2];
      const pair = shuffledPairs[i2 / 2];
      const [deckTile1, deckTile2] = pair;
      const id1 = tile1.id;
      const id2 = tile2.id;
      tileDb.set(id1, {
        id: id1,
        cardId: deckTile1.cardId,
        material: deckTile1.material,
        x: tile1.x,
        y: tile1.y,
        z: tile1.z,
        deleted: false,
        selected: false
      });
      tileDb.set(id2, {
        id: id2,
        cardId: deckTile2.cardId,
        material: deckTile2.material,
        x: tile2.x,
        y: tile2.y,
        z: tile2.z,
        deleted: false,
        selected: false
      });
    }
    return tileDb.byId;
  }
  const MUTATION_RANKS = {
    mutation1: ["crack", "bam"],
    mutation2: ["dot", "crack"],
    mutation3: ["bam", "dot"]
  };
  const MUTATION_MATERIALS = {
    r: ["bone", "garnet", "ruby"],
    g: ["bone", "jade", "emerald"],
    b: ["bone", "topaz", "sapphire"]
  };
  function changeSuits(tileDb, tiles2, fromSuit, toSuit) {
    for (const tile of tiles2) {
      const newCardId = tile.cardId.replace(fromSuit, toSuit);
      const material = tile.material;
      const color2 = isSuit(tile.cardId).colors[0];
      const materialIndex = MUTATION_MATERIALS[color2].indexOf(material);
      const newColor = isSuit(newCardId).colors[0];
      const newMaterial = MUTATION_MATERIALS[newColor][materialIndex];
      tileDb.set(tile.id, { ...tile, cardId: newCardId, material: newMaterial });
      animate({ id: tile.id, name: "mutate" });
    }
  }
  function resolveMutations({
    tileDb,
    tile
  }) {
    const mutationCard = isMutation(tile.cardId);
    if (!mutationCard) return;
    play("mutation");
    const id = mutationCard.id;
    const [aSuit, bSuit] = MUTATION_RANKS[id];
    const aTiles = tileDb.all.filter(
      (tile2) => getCard(tile2.cardId).suit === aSuit
    );
    const bTiles = tileDb.all.filter(
      (tile2) => getCard(tile2.cardId).suit === bSuit
    );
    changeSuits(tileDb, aTiles, aSuit, bSuit);
    changeSuits(tileDb, bTiles, bSuit, aSuit);
  }
  function parseNumber(cardId) {
    const rank = Number.parseInt(getCard(cardId).rank);
    if (Number.isNaN(rank)) return null;
    return rank;
  }
  function nextNumber(number) {
    if (number === 9) return 1;
    return number + 1;
  }
  function continuesPhoenixRun(number, cardId) {
    const rank = parseNumber(cardId);
    if (rank === null) return false;
    if (number === void 0) return true;
    return rank === nextNumber(number);
  }
  function maybeStartsPhoenixRun(game2, card) {
    const canStart = card && !game2.dragonRun;
    game2.phoenixRun = canStart ? { number: void 0, combo: 1 } : void 0;
  }
  function resolvePhoenixRun({ game: game2, tile }) {
    const phoenixRun = game2.phoenixRun;
    const newCardId = tile.cardId;
    const phoenixCard = isPhoenix(newCardId);
    if (!phoenixRun) {
      maybeStartsPhoenixRun(game2, phoenixCard);
      return;
    }
    if (!continuesPhoenixRun(phoenixRun.number, newCardId)) {
      maybeStartsPhoenixRun(game2, phoenixCard);
      captureEvent("phoenix_run_finished", {
        combo: phoenixRun.combo
      });
      return;
    }
    const number = parseNumber(newCardId);
    if (number === null) return;
    if (phoenixRun.combo === 10) {
      game2.phoenixRun = void 0;
    } else {
      phoenixRun.combo = phoenixRun.combo + 1;
    }
    phoenixRun.number = number;
  }
  function getNewTile(tileDb, tile, axis, bias) {
    const MAP_SIZE = {
      x: mapGetWidth(),
      y: mapGetHeight()
    };
    const value = tile[axis];
    if (bias === 0) return;
    const direction = Math.sign(bias);
    if (tile[axis] === 0 && direction === -1) return;
    if (tile[axis] === MAP_SIZE[axis] - 1 && direction === 1) return;
    for (let attempt = Math.abs(bias); attempt > 0; attempt--) {
      const displacement = attempt * direction;
      const newValue = value + displacement;
      const newTile = { ...tile, [axis]: newValue };
      if (overlaps(tileDb, newTile, 0)) continue;
      if (!fullyOverlaps(tileDb, newTile, -1)) continue;
      return newTile;
    }
    return;
  }
  const BIASES = {
    n: ["y", -2],
    s: ["y", 2],
    e: ["x", 2],
    w: ["x", -2]
  };
  function resolveWinds({ tileDb, tile }) {
    const windCard = isWind(tile.cardId);
    if (!windCard) return;
    play("wind");
    const wind = windCard.rank;
    const [axis, bias] = BIASES[wind];
    const highestLevel = tileDb.all.reduce(
      (max, tile2) => Math.max(max, tile2.z),
      0
    );
    for (let z = 1; z <= highestLevel; z++) {
      const direction = Math.sign(bias);
      const zTiles = tileDb.filterBy({ z, deleted: false }).toSorted((a2, b) => direction * (b[axis] - a2[axis]));
      for (const tile2 of zTiles) {
        const newTile = getNewTile(tileDb, tile2, axis, bias);
        if (!newTile) continue;
        tileDb.set(tile2.id, { ...newTile });
        animate({ id: tile2.id, name: "wind" });
      }
    }
  }
  function gameOverCondition(tileDb, game2) {
    const tilesAlive = tileDb.filterBy({ deleted: false });
    if (tilesAlive.length === 0) {
      return "empty-board";
    }
    const availableTiles = getAvailablePairs(tileDb, game2);
    if (availableTiles.length === 0) {
      return "no-pairs";
    }
    return null;
  }
  function getAvailablePairs(tileDb, game2) {
    const tiles2 = getFreeTiles(tileDb, game2);
    const pairs = [];
    for (let i2 = 0; i2 < tiles2.length; i2++) {
      for (let j = i2 + 1; j < tiles2.length; j++) {
        const tile1 = tiles2[i2];
        const tile2 = tiles2[j];
        if (!cardsMatch(tile1.cardId, tile2.cardId)) continue;
        pairs.push([tile1, tile2]);
      }
    }
    return pairs;
  }
  function getMaterialPoints(material) {
    switch (material) {
      case "topaz":
      case "quartz":
      case "garnet":
        return 1;
      case "jade":
        return 2;
      case "sapphire":
      case "obsidian":
      case "ruby":
        return 24;
      case "emerald":
        return 48;
      default:
        return 0;
    }
  }
  function getElements(cardId, tileDb) {
    const colors = getColors(cardId, tileDb);
    const elements2 = colors.flatMap(
      (rank) => tileDb.filterBy({ deleted: false, cardId: `element${rank}` })
    );
    return {
      visibleElements: elements2.filter((tile) => !isCovered(tileDb, tile)).length,
      freeElements: elements2.filter((tile) => isFree(tileDb, tile)).length
    };
  }
  function isTaijituActive(tile, tileDb) {
    const taijituCard = isTaijitu(tile.cardId);
    if (!taijituCard) return false;
    const find = getFinder(tileDb, tile);
    const leftTile = find(-2, -1) || find(-2, 0) || find(-2, 1);
    const rightTile = find(2, -1) || find(2, 0) || find(2, 1);
    const topTile = find(-1, -2) || find(0, -2) || find(1, -2);
    const bottomTile = find(-1, 2) || find(0, 2) || find(1, 2);
    return [leftTile, rightTile, topTile, bottomTile].some((adjacentTile) => {
      if (!adjacentTile) return false;
      return cardsMatch(tile.cardId, adjacentTile.cardId) && isFree(tileDb, adjacentTile);
    });
  }
  function getTaijituMultiplier(tiles2) {
    const [tile1, tile2] = tiles2;
    if (tile1.z !== tile2.z) return 1;
    if (!tiles2.every((tile) => isTaijitu(tile.cardId))) return 1;
    const xDistance = Math.abs(tile1.x - tile2.x);
    const yDistance = Math.abs(tile1.y - tile2.y);
    const isAdjacent = xDistance === 2 && yDistance < 1 || xDistance < 1 && yDistance === 2;
    return isAdjacent ? 3 : 1;
  }
  let shadowMemoArmed = false;
  let shadowMemoDb = null;
  let shadowMemo = null;
  function setShadowMemo(armed) {
    shadowMemoArmed = armed;
    if (!armed) {
      shadowMemoDb = null;
      shadowMemo = null;
    }
  }
  function getActiveShadows(tileDb) {
    if (shadowMemoArmed && shadowMemoDb === tileDb && shadowMemo) return shadowMemo;
    const cards = tileDb.filterBy({ deleted: false }).flatMap((tile) => {
      const shadowCard = isShadow(tile.cardId);
      return shadowCard && isFree(tileDb, tile) ? shadowCard : [];
    });
    const suits = [
      ["bam", "g"],
      ["crack", "r"],
      ["dot", "b"]
    ];
    const result = /* @__PURE__ */ new Set([]);
    for (const [suit, color2] of suits) {
      if (!cards.some((card) => card.rank === color2)) continue;
      result.add(suit);
    }
    if (shadowMemoArmed) {
      shadowMemoDb = tileDb;
      shadowMemo = result;
    }
    return result;
  }
  function getPoints({
    game: game2,
    tile,
    tileDb
  }) {
    const rawPoints = getRawPoints({
      cardId: tile.cardId,
      material: getMaterial({ tile, game: game2, tileDb })
    });
    const dragonRunMultiplier = getDragonMultiplier(game2);
    const phoenixRunMultiplier = getPhoenixRunMultiplier(game2);
    const { visibleElements, freeElements } = getElements(tile.cardId, tileDb);
    return (rawPoints + visibleElements) * Math.max(1, dragonRunMultiplier + phoenixRunMultiplier + freeElements);
  }
  function getMaterialCoins(material) {
    switch (material) {
      case "garnet":
        return 1;
      case "ruby":
        return 3;
      default:
        return 0;
    }
  }
  function getCoins({
    tile,
    game: game2,
    tileDb
  }) {
    const materialCoins = getMaterialCoins(getMaterial({ tile, game: game2, tileDb }));
    const rabbitCoins = isRabbit(tile.cardId) ? 1 : 0;
    return materialCoins + rabbitCoins;
  }
  function getRawPoints({
    cardId,
    material
  }) {
    const cardPoints = getCard(cardId).points;
    const materialPoints = getMaterialPoints(material);
    return cardPoints + materialPoints;
  }
  function getFreeTiles(tileDb, game2) {
    return tileDb.filterBy({ deleted: false }).filter((tile) => isFree(tileDb, tile, game2));
  }
  function selectTile({
    tileDb,
    game: game2,
    tileId
  }) {
    batch(() => {
      const tile = tileDb.get(tileId);
      if (!tile) throw new Error("Tile not found");
      const firstTile = tileDb.findBy({ selected: true });
      if (!firstTile) {
        tileDb.set(tileId, { ...tile, selected: true });
        return;
      }
      if (firstTile.id === tileId) {
        tileDb.set(tileId, { ...tile, selected: false });
        animate({ id: tileId, name: "shake" });
        play("shake");
        return;
      }
      tileDb.set(firstTile.id, { ...firstTile, selected: false });
      const tiles2 = [firstTile, tile];
      if (cardsMatch(firstTile.cardId, tile.cardId)) {
        deleteTiles(tileDb, tiles2);
        resolveDragons({ game: game2, tile, tileDb });
        resolvePhoenixRun({ game: game2, tile });
        resolveMutations({ tileDb, tile });
        resolveBlackMaterials({ tile, game: game2, tileDb });
        const taijituMultiplier = getTaijituMultiplier(tiles2);
        if (taijituMultiplier > 1) play("gong2");
        for (const tile2 of tiles2) {
          const newPoints = getPoints({ game: game2, tile: tile2, tileDb }) * taijituMultiplier;
          const newCoins = getCoins({ tile: tile2, game: game2, tileDb });
          if (newCoins) play("coin");
          tileDb.set(tile2.id, { ...tile2, points: newPoints, coins: newCoins });
          game2.points += newPoints;
          game2.coins += newCoins;
        }
        resolveGems({ tile, game: game2 });
        resolveJokers({ tileDb, tile });
        resolveWinds({ tileDb, tile });
        if (!isMutation(tile.cardId) && !isDragon(tile.cardId) && !isPhoenix(tile.cardId) && !isGem(tile.cardId) && !isJoker(tile.cardId) && !isWind(tile.cardId)) {
          play("ding");
        }
        playClearCombo();
      } else {
        if (!resolveJumpingTiles({ tiles: tiles2, tileDb })) {
          for (const tile2 of tiles2) {
            animate({ id: tile2.id, name: "shake" });
          }
          play("shake");
          resetClearCombo();
        }
      }
      const condition = gameOverCondition(tileDb, game2);
      if (condition) {
        game2.pause = true;
        game2.endCondition = condition;
        return;
      }
    });
  }
  const CLEAR_VOICES = [
    "great",
    "nice",
    "super",
    "awesome",
    "amazing",
    "unreal",
    "fantastic",
    "legendary"
  ];
  const CLEAR_GAP = 3e3;
  let clearClock = 0;
  let clearStreak = 0;
  function resetClearCombo() {
    clearStreak = 0;
    clearClock = 0;
  }
  function playClearCombo() {
    const now = Date.now();
    if (!clearClock || now - clearClock > CLEAR_GAP) clearStreak = 0;
    else clearStreak += 1;
    clearClock = now;
    if (clearStreak < 3) return;
    const index = Math.min(clearStreak - 3, CLEAR_VOICES.length - 1);
    play(CLEAR_VOICES[index]);
  }
  function frogMatchesLotus(cardIds) {
    const [cardId1, cardId2] = cardIds;
    const frog = isFrog(cardId1);
    const lotus = isLotus(cardId2);
    if (!frog || !lotus) return false;
    return frog.rank === lotus.rank;
  }
  function cardsMatch(cardId1, cardId2) {
    if (isFlower(cardId1) && isFlower(cardId2)) {
      return true;
    }
    if (frogMatchesLotus([cardId1, cardId2]) || frogMatchesLotus([cardId2, cardId1])) {
      return true;
    }
    return cardId1 === cardId2;
  }
  function deleteTiles(tileDb, tiles2) {
    for (const tile of tiles2) {
      tileDb.set(tile.id, { ...tile, deleted: true, selected: false });
      animate({ id: tile.id, name: "deleted" });
    }
  }
  const deckTileIndexes = {
    cardId: (tile) => tile.cardId,
    material: (tile) => tile.material
  };
  function getInitialPairs() {
    const pairs = [];
    const regularTiles = [...bams, ...cracks, ...dots];
    for (const tile of regularTiles) {
      pairs.push([tile, tile]);
    }
    return pairs;
  }
  function checkSuit(cardId, suit) {
    const card = getCard(cardId);
    return card.suit === suit ? card : null;
  }
  function isDragon(cardId) {
    return checkSuit(cardId, "dragon");
  }
  function isMutation(cardId) {
    return checkSuit(cardId, "mutation");
  }
  function isFlower(cardId) {
    return checkSuit(cardId, "flower");
  }
  function isWind(cardId) {
    return checkSuit(cardId, "wind");
  }
  function isSuit(cardId) {
    return isBam(cardId) || isCrack(cardId) || isDot(cardId);
  }
  function isBam(cardId) {
    return checkSuit(cardId, "bam");
  }
  function isCrack(cardId) {
    return checkSuit(cardId, "crack");
  }
  function isDot(cardId) {
    return checkSuit(cardId, "dot");
  }
  function isRabbit(cardId) {
    return checkSuit(cardId, "rabbit");
  }
  function isJoker(cardId) {
    return checkSuit(cardId, "joker");
  }
  function isPhoenix(cardId) {
    return checkSuit(cardId, "phoenix");
  }
  function isElement(cardId) {
    return checkSuit(cardId, "element");
  }
  function isFrog(cardId) {
    return checkSuit(cardId, "frog");
  }
  function isGem(cardId) {
    return checkSuit(cardId, "gem");
  }
  function isSparrow(cardId) {
    return checkSuit(cardId, "sparrow");
  }
  function isLotus(cardId) {
    return checkSuit(cardId, "lotus");
  }
  function isTaijitu(cardId) {
    return checkSuit(cardId, "taijitu");
  }
  function isShadow(cardId) {
    return checkSuit(cardId, "shadow");
  }
  function coord(position) {
    return `${position.x},${position.y},${position.z}`;
  }
  const tileIndexes = {
    x: (tile) => tile.x,
    y: (tile) => tile.y,
    z: (tile) => tile.z,
    deleted: (tile) => tile.deleted,
    selected: (tile) => tile.selected,
    coord,
    cardId: (tile) => tile.cardId
  };
  function initTileDb(tiles2) {
    const db = new Database(tileIndexes);
    db.update(tiles2);
    return db;
  }
  function fullyOverlaps(tileDb, position, z) {
    const find = getFinder(tileDb, position);
    const left = find(-1, 0, z);
    const right = find(1, 0, z);
    const top = find(0, -1, z);
    const bottom = find(0, 1, z);
    const topLeft = find(-1, -1, z);
    const topRight = find(1, -1, z);
    const bottomLeft = find(-1, 1, z);
    const bottomRight = find(1, 1, z);
    const center = find(0, 0, z);
    return !!(center || left && right || top && bottom || topLeft && bottomRight || topRight && bottomLeft || topLeft && topRight && bottomLeft || topLeft && topRight && bottomRight || topLeft && bottomLeft && bottomRight || topRight && bottomLeft && bottomRight || topLeft && topRight && bottomLeft && bottomRight);
  }
  function overlaps(tileDb, position, z) {
    const find = getFinder(tileDb, position);
    const area = [-1, 0, 1];
    for (const x of area) {
      for (const y2 of area) {
        const tile = find(x, y2, z);
        if (tile) return tile;
      }
    }
    return null;
  }
  function getFreedoms(tileDb, position) {
    const find = getFinder(tileDb, position);
    const hasLeftTile = find(-2, -1) || find(-2, 0) || find(-2, 1);
    const hasRightTile = find(2, -1) || find(2, 0) || find(2, 1);
    const hasTopTile = find(-1, -2) || find(0, -2) || find(1, -2);
    const hasBottomTile = find(-1, 2) || find(0, 2) || find(1, 2);
    return {
      left: !hasLeftTile,
      right: !hasRightTile,
      top: !hasTopTile,
      bottom: !hasBottomTile
    };
  }
  function getFinder(tileDb, position) {
    return (x = 0, y2 = 0, z = 0) => {
      const tile = tileDb.filterBy({
        coord: coord({
          x: position.x + x,
          y: position.y + y2,
          z: position.z + z
        })
      }).find((t2) => !t2.deleted);
      if (!tile) return null;
      return tile;
    };
  }
  function isCovered(tileDb, tile) {
    return overlaps(tileDb, tile, 1);
  }
  function isFree(tileDb, tile, game2) {
    if (tile.deleted) return false;
    if (isCovered(tileDb, tile)) return false;
    const material = getMaterial({ tile, game: game2, tileDb });
    if (material === "topaz" || material === "sapphire") return true;
    const freedoms = getFreedoms(tileDb, tile);
    return freedoms.left || freedoms.right;
  }
  function getShadowMaterial(cardId, material, tileDb) {
    const suitCard = isSuit(cardId);
    if (!suitCard) return material;
    if (material === "bone") return material;
    const activeShadows = getActiveShadows(tileDb);
    if (activeShadows.has(suitCard.suit)) {
      return isShiny(material) ? "obsidian" : "quartz";
    }
    return material;
  }
  function getMaterial({
    tile,
    tileDb,
    game: game2
  }) {
    const temporaryMaterial = game2 == null ? void 0 : game2.temporaryMaterial;
    if (temporaryMaterial) {
      const materials2 = {
        topaz: { color: "b", evolution: "sapphire" },
        garnet: { color: "r", evolution: "ruby" },
        jade: { color: "g", evolution: "emerald" },
        quartz: { color: "k", evolution: "obsidian" }
      };
      const { color: color2, evolution } = materials2[temporaryMaterial];
      const card = getCard(tile.cardId);
      let material = temporaryMaterial;
      if (tile.material !== "bone") {
        material = evolution;
      }
      if (new Set(card.colors).has(color2)) {
        return getShadowMaterial(tile.cardId, material, tileDb);
      }
    }
    return getShadowMaterial(tile.cardId, tile.material, tileDb);
  }
  function getDragonMultiplier(game2) {
    var _a, _b;
    return (_b = (_a = game2.dragonRun) == null ? void 0 : _a.combo) != null ? _b : 0;
  }
  function getPhoenixRunMultiplier(game2) {
    var _a, _b;
    return ((_b = (_a = game2.phoenixRun) == null ? void 0 : _a.combo) != null ? _b : 0) * 2;
  }
  function resolveBlackMaterials({
    tile,
    game: game2,
    tileDb
  }) {
    game2.pause = getMaterial({ tile, game: game2, tileDb }) === "obsidian" || getMaterial({ tile, game: game2, tileDb }) === "quartz";
  }
  function getColors(cardId, tileDb) {
    const card = getCard(cardId);
    const colors = card.colors;
    if (!isSuit(cardId)) {
      return colors;
    }
    const activeShadows = getActiveShadows(tileDb);
    if (activeShadows.has(card.suit)) {
      return ["k"];
    }
    return colors;
  }
  function cardMatchesColor(color2, cardId, tileDb) {
    return a$1(color2, getColors(cardId, tileDb));
  }
  function jump({
    fromTile,
    toPosition,
    tileDb
  }) {
    const newTile = { ...fromTile, ...toPosition };
    tileDb.set(fromTile.id, { ...newTile });
    animate({ id: fromTile.id, name: "jump" });
  }
  function resolveJumpingTiles({
    tiles: tiles2,
    tileDb
  }) {
    const [firstTile, tile] = tiles2;
    const frogCard = isFrog(firstTile.cardId);
    function color2(card, tile2) {
      return cardMatchesColor(card.rank, tile2.cardId, tileDb);
    }
    if (frogCard && color2(frogCard, tile)) {
      const toPosition = { x: tile.x, y: tile.y, z: tile.z + 1 };
      jump({ fromTile: firstTile, toPosition, tileDb });
      play("frog");
      return true;
    }
    const sparrowCard = isSparrow(firstTile.cardId);
    if (sparrowCard && color2(sparrowCard, tile) || isSparrow(tile.cardId)) {
      const fromPosition = { x: firstTile.x, y: firstTile.y, z: firstTile.z };
      const toPosition = { x: tile.x, y: tile.y, z: tile.z };
      jump({ fromTile: firstTile, toPosition, tileDb });
      jump({ fromTile: tile, toPosition: fromPosition, tileDb });
      play("sparrow");
      return true;
    }
    const lotusCard = isLotus(tile.cardId);
    if (lotusCard && color2(lotusCard, firstTile)) {
      const toPosition = { x: tile.x, y: tile.y, z: tile.z + 1 };
      jump({ fromTile: firstTile, toPosition, tileDb });
      play("lotus");
      return true;
    }
    return false;
  }
  function mapGet(map, x, y2, z) {
    var _a, _b, _c, _d;
    if (x < 0 || y2 < 0 || z < 0) return null;
    return (_d = (_c = (_b = (_a = map[z]) == null ? void 0 : _a[y2]) == null ? void 0 : _b[x]) == null ? void 0 : _c.toString()) != null ? _d : null;
  }
  function mapGetWidth() {
    return RESPONSIVE_MAP[0][0].length;
  }
  function mapGetHeight() {
    return RESPONSIVE_MAP[0].length;
  }
  function mapGetLevels() {
    return RESPONSIVE_MAP.length;
  }
  function isShiny(material) {
    return material === "obsidian" || material === "sapphire" || material === "emerald" || material === "ruby";
  }
  function opacity(material) {
    if (material === "bone") return 1;
    return 0.5;
  }
  function getMap(tiles2) {
    const limitedMap = JSON.parse(JSON.stringify(RESPONSIVE_MAP));
    return limitedMap.map(
      (level) => level.map(
        (row) => row.map(
          (tile) => tile !== null && tile > tiles2 ? null : tile
        )
      )
    );
  }
  const bams = [
    { id: "bam1", suit: "bam", rank: "1", colors: ["g"], points: 1 },
    { id: "bam2", suit: "bam", rank: "2", colors: ["g"], points: 1 },
    { id: "bam3", suit: "bam", rank: "3", colors: ["g"], points: 1 },
    { id: "bam4", suit: "bam", rank: "4", colors: ["g"], points: 1 },
    { id: "bam5", suit: "bam", rank: "5", colors: ["g"], points: 1 },
    { id: "bam6", suit: "bam", rank: "6", colors: ["g"], points: 1 },
    { id: "bam7", suit: "bam", rank: "7", colors: ["g"], points: 1 },
    { id: "bam8", suit: "bam", rank: "8", colors: ["g"], points: 1 },
    { id: "bam9", suit: "bam", rank: "9", colors: ["g"], points: 1 }
  ];
  const cracks = [
    { id: "crack1", suit: "crack", rank: "1", colors: ["r"], points: 1 },
    { id: "crack2", suit: "crack", rank: "2", colors: ["r"], points: 1 },
    { id: "crack3", suit: "crack", rank: "3", colors: ["r"], points: 1 },
    { id: "crack4", suit: "crack", rank: "4", colors: ["r"], points: 1 },
    { id: "crack5", suit: "crack", rank: "5", colors: ["r"], points: 1 },
    { id: "crack6", suit: "crack", rank: "6", colors: ["r"], points: 1 },
    { id: "crack7", suit: "crack", rank: "7", colors: ["r"], points: 1 },
    { id: "crack8", suit: "crack", rank: "8", colors: ["r"], points: 1 },
    { id: "crack9", suit: "crack", rank: "9", colors: ["r"], points: 1 }
  ];
  const dots = [
    { id: "dot1", suit: "dot", rank: "1", colors: ["b"], points: 1 },
    { id: "dot2", suit: "dot", rank: "2", colors: ["b"], points: 1 },
    { id: "dot3", suit: "dot", rank: "3", colors: ["b"], points: 1 },
    { id: "dot4", suit: "dot", rank: "4", colors: ["b"], points: 1 },
    { id: "dot5", suit: "dot", rank: "5", colors: ["b"], points: 1 },
    { id: "dot6", suit: "dot", rank: "6", colors: ["b"], points: 1 },
    { id: "dot7", suit: "dot", rank: "7", colors: ["b"], points: 1 },
    { id: "dot8", suit: "dot", rank: "8", colors: ["b"], points: 1 },
    { id: "dot9", suit: "dot", rank: "9", colors: ["b"], points: 1 }
  ];
  const winds = [
    { id: "windn", suit: "wind", rank: "n", colors: ["k"], points: 3 },
    { id: "windw", suit: "wind", rank: "w", colors: ["k"], points: 3 },
    { id: "winds", suit: "wind", rank: "s", colors: ["k"], points: 3 },
    { id: "winde", suit: "wind", rank: "e", colors: ["k"], points: 3 }
  ];
  const dragons = [
    { id: "dragonr", suit: "dragon", rank: "r", colors: ["r"], points: 2 },
    { id: "dragong", suit: "dragon", rank: "g", colors: ["g"], points: 2 },
    { id: "dragonb", suit: "dragon", rank: "b", colors: ["b"], points: 2 },
    { id: "dragonk", suit: "dragon", rank: "k", colors: ["k"], points: 2 }
  ];
  const rabbits = [
    { id: "rabbitr", suit: "rabbit", rank: "r", colors: ["r"], points: 2 },
    { id: "rabbitg", suit: "rabbit", rank: "g", colors: ["g"], points: 2 },
    { id: "rabbitb", suit: "rabbit", rank: "b", colors: ["b"], points: 2 }
  ];
  const frogs = [
    { id: "frogr", suit: "frog", rank: "r", colors: ["r"], points: 2 },
    { id: "frogb", suit: "frog", rank: "b", colors: ["b"], points: 2 },
    { id: "frogg", suit: "frog", rank: "g", colors: ["g"], points: 2 }
  ];
  const lotuses = [
    { id: "lotusr", suit: "lotus", rank: "r", colors: ["r"], points: 2 },
    { id: "lotusb", suit: "lotus", rank: "b", colors: ["b"], points: 2 },
    { id: "lotusg", suit: "lotus", rank: "g", colors: ["g"], points: 2 }
  ];
  const shadows = [
    { id: "shadowr", suit: "shadow", rank: "r", colors: ["r", "k"], points: 10 },
    { id: "shadowb", suit: "shadow", rank: "b", colors: ["b", "k"], points: 10 },
    { id: "shadowg", suit: "shadow", rank: "g", colors: ["g", "k"], points: 10 }
  ];
  const sparrows = [
    { id: "sparrowr", suit: "sparrow", rank: "r", colors: ["r"], points: 2 },
    { id: "sparrowb", suit: "sparrow", rank: "b", colors: ["b"], points: 2 },
    { id: "sparrowg", suit: "sparrow", rank: "g", colors: ["g"], points: 2 }
  ];
  const phoenixes = [
    { id: "phoenix", suit: "phoenix", rank: "", colors: ["k"], points: 2 }
  ];
  const taijitu = [
    { id: "taijitur", suit: "taijitu", rank: "r", colors: ["r"], points: 8 },
    { id: "taijitug", suit: "taijitu", rank: "g", colors: ["g"], points: 8 },
    { id: "taijitub", suit: "taijitu", rank: "b", colors: ["b"], points: 8 }
  ];
  const mutations = [
    { id: "mutation1", suit: "mutation", rank: "", colors: ["r", "g"], points: 4 },
    { id: "mutation2", suit: "mutation", rank: "", colors: ["b", "r"], points: 4 },
    { id: "mutation3", suit: "mutation", rank: "", colors: ["g", "b"], points: 4 }
  ];
  const flowers = [
    { id: "flower1", suit: "flower", rank: "", colors: ["r", "g", "b"], points: 4 },
    { id: "flower2", suit: "flower", rank: "", colors: ["r", "g", "b"], points: 4 },
    { id: "flower3", suit: "flower", rank: "", colors: ["r", "g", "b"], points: 4 }
  ];
  const elements = [
    { id: "elementr", suit: "element", rank: "r", colors: ["r"], points: 5 },
    { id: "elementg", suit: "element", rank: "g", colors: ["g"], points: 5 },
    { id: "elementb", suit: "element", rank: "b", colors: ["b"], points: 5 },
    { id: "elementk", suit: "element", rank: "k", colors: ["k"], points: 5 }
  ];
  const gems = [
    { id: "gemr", suit: "gem", rank: "r", colors: ["r"], points: 6 },
    { id: "gemg", suit: "gem", rank: "g", colors: ["g"], points: 6 },
    { id: "gemb", suit: "gem", rank: "b", colors: ["b"], points: 6 },
    { id: "gemk", suit: "gem", rank: "k", colors: ["k"], points: 6 }
  ];
  const jokers = [
    { id: "joker", suit: "joker", rank: "", colors: ["g", "r", "b", "k"], points: 8 }
  ];
  const CARDS_BY_ID = c$1(
    [
      ...bams,
      ...cracks,
      ...dots,
      ...winds,
      ...dragons,
      ...flowers,
      ...jokers,
      ...frogs,
      ...lotuses,
      ...sparrows,
      ...rabbits,
      ...phoenixes,
      ...elements,
      ...mutations,
      ...taijitu,
      ...gems,
      ...shadows
    ],
    (c2) => c2.id
  );
  function getCard(card) {
    return CARDS_BY_ID[card];
  }
  function getPenalty(time, round) {
    return Math.floor(time * round.timerPoints);
  }
  const huesAndShades = {
    base: {
      "0": "oklch(99.85% 0.002 85)",
      "1000": "oklch(12% 0.003 85)"
    },
    bam: {
      90: "#e7f7e7",
      80: "#c7f4c7",
      70: "#a4e5a3",
      60: "#7ac077",
      50: "#3b9a36",
      40: "#005700",
      30: "#043a03",
      20: "#082107",
      10: "#001300"
    },
    crack: {
      90: "#fcf0ee",
      80: "#fdddd8",
      70: "#fdc1b9",
      60: "#f08d83",
      50: "#d94b44",
      40: "#84090b",
      30: "#58110f",
      20: "#3b0306",
      10: "#240105"
    },
    dot: {
      90: "#ecf3fd",
      80: "#d9e7fc",
      70: "#b7d4fc",
      60: "#7faeed",
      50: "#2c80ef",
      40: "#004192",
      30: "#052c63",
      20: "#011a41",
      10: "#010d26"
    },
    bone: {
      90: "#fef1d4",
      80: "#fee1b7",
      70: "#f8bb73",
      60: "#f3a04e",
      50: "#e4843f",
      40: "#b86544",
      30: "#7a3b2e",
      20: "#49211b",
      10: "#1a0805"
    },
    black: {
      90: "#f6f3ec",
      80: "#eae7dc",
      70: "#d7d3c4",
      60: "#b3ad9b",
      50: "#888272",
      40: "#4c4635",
      30: "#352e1e",
      20: "#221c0b",
      10: "#120e05"
    }
  };
  function hueFromColor(color2) {
    return {
      r: "crack",
      g: "bam",
      b: "dot",
      k: "black"
    }[color2];
  }
  function hueFromMaterial(material) {
    return {
      bone: "bone",
      topaz: "dot",
      sapphire: "dot",
      garnet: "crack",
      ruby: "crack",
      jade: "bam",
      emerald: "bam",
      quartz: "black",
      obsidian: "black"
    }[material];
  }
  const flatten = {};
  for (const hue in huesAndShades) {
    for (const shade in huesAndShades[hue]) {
      const shades = huesAndShades[hue];
      flatten[`${hue}${shade}`] = shades[shade];
    }
  }
  const color = flatten;
  function colorize(hue, shade) {
    return `${hue}${shade}`;
  }
  function alpha(colorName, alpha2) {
    const r2 = Number.parseInt(colorName.slice(1, 3), 16);
    const g2 = Number.parseInt(colorName.slice(3, 5), 16);
    const b = Number.parseInt(colorName.slice(5, 7), 16);
    return `rgba(${r2}, ${g2}, ${b}, ${alpha2})`;
  }
  function getHueColor(hue) {
    return (shade) => color[colorize(hue, shade)];
  }
  function createPersistantMutable(params) {
    const persistedState = localStorage.getItem(params.namespace);
    const mutable = createMutable(
      persistedState ? JSON.parse(persistedState) : params.init()
    );
    createEffect(() => {
      localStorage.setItem(params.namespace, JSON.stringify(mutable));
    });
    return mutable;
  }
  function setMutable(mutable, value) {
    modifyMutable(mutable, reconcile(value));
  }
  const NAMESPACE = "global-state-v4";
  const MUSIC_VOLUME_DEFAULT = 0.2;
  const MUSIC_VOLUME_KEY = "music-volume-default-v1";
  function createGlobalState() {
    const state = createPersistantMutable({
      namespace: NAMESPACE,
      init: () => ({
        soundVolume: 1,
        musicVolume: MUSIC_VOLUME_DEFAULT,
        difficulty: "easy",
        locale: resolveLocale(navigator.language)
      })
    });
    try {
      if (!localStorage.getItem(MUSIC_VOLUME_KEY)) {
        if (state.musicVolume === 1) state.musicVolume = MUSIC_VOLUME_DEFAULT;
        localStorage.setItem(MUSIC_VOLUME_KEY, "1");
      }
    } catch (e2) {
      if (state.musicVolume === 1) state.musicVolume = MUSIC_VOLUME_DEFAULT;
    }
    return state;
  }
  const urlAlphabet = "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";
  let nanoid = (size = 21) => {
    let id = "";
    let bytes = crypto.getRandomValues(new Uint8Array(size |= 0));
    while (size--) {
      id += urlAlphabet[bytes[size] & 63];
    }
    return id;
  };
  function createPersistentDatabase(params) {
    const persistedState = localStorage.getItem(params.namespace);
    const db = params.db;
    if (persistedState) {
      db.update(JSON.parse(persistedState));
    } else {
      params.init();
    }
    createEffect(() => {
      localStorage.setItem(params.namespace, JSON.stringify(db.byId));
    });
  }
  const DECK_STATE_NAMESPACE = "deck-state-v4";
  const DECK_CAPACITY$1 = 163;
  function deckWithinCapacity(deck2) {
    const maxCards = Math.floor(DECK_CAPACITY$1 / 2);
    if (deck2.length <= maxCards) return deck2;
    return [...deck2].sort(
      (a2, b) => getMaterialPoints(b.material) - getMaterialPoints(a2.material)
    ).slice(0, maxCards);
  }
  function createDeckState() {
    const db = new Database(deckTileIndexes);
    createPersistentDatabase({
      namespace: DECK_STATE_NAMESPACE,
      db,
      init: () => {
        initializeDeckState(db);
      }
    });
    return db;
  }
  function initializeDeckState(deck2) {
    batch(() => {
      deck2.update({});
      const pairs = getInitialPairs();
      for (const [i2, cards] of pairs.entries()) {
        const id = i2.toString();
        deck2.set(id, {
          id,
          cardId: cards[0].id,
          material: "bone"
        });
      }
    });
  }
  const MAX_DEAL_ATTEMPTS = 40;
  function positionsFromMap(map) {
    const positions = [];
    for (let z = 0; z < map.length; z++) {
      const level = map[z];
      if (!level) continue;
      for (let y2 = 0; y2 < level.length; y2++) {
        const row = level[y2];
        if (!row) continue;
        for (let x = 0; x < row.length; x++) {
          const id = mapGet(map, x, y2, z);
          const prev = mapGet(map, x - 1, y2, z);
          const above = mapGet(map, x, y2 - 1, z);
          const sameAsPrev = prev ? prev === id : false;
          const sameAsAbove = above ? above === id : false;
          if (id !== null && !sameAsPrev && !sameAsAbove) {
            positions.push({ id, x, y: y2, z });
          }
        }
      }
    }
    return positions;
  }
  function mapForPairCount(pairCount) {
    let limit = pairCount * 2;
    let map = getMap(limit);
    let positions = positionsFromMap(map);
    while (positions.length % 2 === 1 && limit > 0) {
      limit -= 1;
      map = getMap(limit);
      positions = positionsFromMap(map);
    }
    return { map, positions };
  }
  function deal(rng, map, positions, deck2) {
    const tileDb = initTileDb({});
    for (const position of positions) {
      tileDb.set(position.id, {
        cardId: "bam1",
        material: "bone",
        id: position.id,
        x: position.x,
        y: position.y,
        z: position.z,
        deleted: false,
        selected: false
      });
    }
    const pickOrder = [];
    while (true) {
      const freeTiles = getFreeTiles(tileDb);
      if (freeTiles.length <= 1) break;
      while (freeTiles.length > 1) {
        const idx1 = Math.floor(rng.next() * freeTiles.length);
        const tile1 = freeTiles[idx1];
        freeTiles.splice(idx1, 1);
        const idx2 = Math.floor(rng.next() * freeTiles.length);
        const tile2 = freeTiles[idx2];
        freeTiles.splice(idx2, 1);
        tileDb.del(tile1.id);
        tileDb.del(tile2.id);
        pickOrder.push(tile1, tile2);
      }
    }
    if (tileDb.size > 0) return null;
    const pairs = deck2.map((deckTile) => [
      deckTile,
      deckTile
    ]);
    const shuffledPairs = shuffle(pairs, rng);
    for (let i2 = 0; i2 < pickOrder.length; i2 += 2) {
      const tile1 = pickOrder[pickOrder.length - 1 - i2];
      const tile2 = pickOrder[pickOrder.length - 2 - i2];
      const pair = shuffledPairs[i2 / 2];
      const [deckTile1, deckTile2] = pair;
      const id1 = mapGet(map, tile1.x, tile1.y, tile1.z);
      const id2 = mapGet(map, tile2.x, tile2.y, tile2.z);
      tileDb.set(id1, {
        id: id1,
        cardId: deckTile1.cardId,
        material: deckTile1.material,
        x: tile1.x,
        y: tile1.y,
        z: tile1.z,
        deleted: false,
        selected: false
      });
      tileDb.set(id2, {
        id: id2,
        cardId: deckTile2.cardId,
        material: deckTile2.material,
        x: tile2.x,
        y: tile2.y,
        z: tile2.z,
        deleted: false,
        selected: false
      });
    }
    return tileDb.byId;
  }
  function setupTiles({ rng, deck: deck2 }) {
    let cards = deck2;
    while (cards.length > 0) {
      const { map, positions } = mapForPairCount(cards.length);
      const fitting = cards.slice(0, positions.length / 2);
      for (let attempt = 0; attempt < MAX_DEAL_ATTEMPTS; attempt++) {
        const dealt = deal(rng, map, positions, fitting);
        if (dealt) return dealt;
      }
      cards = fitting.slice(0, -1);
    }
    return {};
  }
  const TILE_STATE_NAMESPACE = "tile-state-v4";
  function createTileState({
    id,
    deck: deck2
  }) {
    const db = new Database(tileIndexes);
    createPersistentDatabase({
      namespace: TILE_STATE_NAMESPACE,
      db,
      init: () => {
        initializeTileState(id, deck2, db);
      }
    });
    return db;
  }
  function initializeTileState(id, deck2, db) {
    const rng = new a(id);
    const newTiles = setupTiles({ rng, deck: deckWithinCapacity(deck2) });
    batch(() => {
      db.update({});
      for (const tile of Object.values(newTiles)) {
        db.set(tile.id, tile);
      }
    });
  }
  const RUN_STATE_NAMESPACE = "run-state-v4";
  const TUTORIAL_SEED = "tutorial-seed";
  const ITEM_COST = 3;
  const ITEM_POOL_SIZE = 9;
  const REROLL_COST = 1;
  const ITEM_COUNT = 5;
  const MAX_COPIES_PER_CARD = 27;
  const PATHS = {
    r: ["garnet", "ruby"],
    g: ["jade", "emerald"],
    b: ["topaz", "sapphire"],
    k: ["quartz", "obsidian"]
  };
  const MEDIUM_SAVE_KEY = "run-mode-medium-v1";
  function createRunState() {
    const run2 = createPersistantMutable({
      namespace: RUN_STATE_NAMESPACE,
      init: () => initialRunState(TUTORIAL_SEED)
    });
    try {
      if (!localStorage.getItem(MEDIUM_SAVE_KEY)) {
        run2.difficulty = "medium";
        localStorage.setItem(MEDIUM_SAVE_KEY, "1");
      }
    } catch (e2) {
      run2.difficulty = "medium";
    }
    return run2;
  }
  function initialRunState(id) {
    var _a;
    let difficulty;
    if (id === TUTORIAL_SEED) {
      difficulty = "medium";
    } else {
      const letter = id[0];
      difficulty = (_a = {
        E: "easy",
        M: "medium",
        H: "hard"
      }[letter]) != null ? _a : "easy";
    }
    return {
      runId: id,
      money: 0,
      round: 1,
      stage: id === TUTORIAL_SEED ? "intro" : "game",
      retries: 0,
      attempts: 0,
      difficulty,
      totalPoints: 0,
      createdAt: Date.now(),
      items: [],
      reroll: 0,
      tutorialStep: id === TUTORIAL_SEED ? 1 : null
    };
  }
  const TIER_COUNT = 24;
  const ROUNDS_PER_TIER = 5;
  const CAMPAIGN_ROUNDS = ROUNDS_PER_TIER * TIER_COUNT;
  function roundsInTier(_difficulty) {
    return ROUNDS_PER_TIER;
  }
  function roundProgress(round) {
    if (round > CAMPAIGN_ROUNDS) {
      return { endless: true, difficulty: TIER_COUNT, stage: round - CAMPAIGN_ROUNDS };
    }
    let remaining = Math.max(1, round);
    for (let difficulty = 1; difficulty <= TIER_COUNT; difficulty++) {
      const size = roundsInTier();
      if (remaining <= size) {
        return { endless: false, difficulty, stage: remaining };
      }
      remaining -= size;
    }
    return { endless: true, difficulty: TIER_COUNT, stage: round - CAMPAIGN_ROUNDS };
  }
  function unlockedLevel(round) {
    let done = 0;
    let cursor = 0;
    for (let difficulty = 1; difficulty <= TIER_COUNT; difficulty++) {
      cursor += roundsInTier();
      if (round < cursor) break;
      done = difficulty;
    }
    return Math.min(TIER_COUNT, done);
  }
  function curveLevel(round) {
    const peak = TIER_COUNT - 1 + (ROUNDS_PER_TIER - 1) / ROUNDS_PER_TIER;
    if (round > CAMPAIGN_ROUNDS) return peak;
    const progress2 = roundProgress(round);
    const size = roundsInTier(progress2.difficulty);
    return progress2.difficulty - 1 + (progress2.stage - 1) / size;
  }
  const DIFFICULTY = {
    easy: {
      timer: { exp: 1.02, lin: 0.3 },
      point: { initial: 40, exp: 2, lin: 5 }
    },
    medium: {
      timer: { exp: 1.05, lin: 0.8 },
      point: { initial: 40, exp: 2.1, lin: 10 }
    },
    hard: {
      timer: { exp: 1.1, lin: 1 },
      point: { initial: 40, exp: 2.2, lin: 15 }
    }
  };
  function generateRound(id, run2) {
    const runId = run2.runId;
    const rng = new a(`round-${runId}-${id}`);
    const { timer, point } = DIFFICULTY[run2.difficulty];
    function variation() {
      const rand = rng.next();
      return 1 + (rand * 2 - 1) * 0.1;
    }
    const var1 = variation();
    const var2 = variation();
    const level = curveLevel(id);
    const timerPoints = (level * timer.lin + timer.exp ** level) / 20 * var1;
    const pointObjective = Math.round(
      (point.initial + level * point.lin + level ** point.exp) * var2 * 1.1
    );
    const round = {
      id,
      timerPoints,
      pointObjective
    };
    return round;
  }
  function getRoundFor(run2) {
    return generateRound(run2.round, run2);
  }
  function getRunLevels(runId) {
    return getLevels(runId);
  }
  function calculateIncome(run2) {
    return Math.round(4 * Math.sqrt(curveLevel(run2.round) + 1));
  }
  function levelForReward(runId, round) {
    if (round > CAMPAIGN_ROUNDS) return void 0;
    const progress2 = roundProgress(round);
    if (progress2.endless || progress2.stage !== roundsInTier(progress2.difficulty)) return void 0;
    return getLevels(runId).find((level) => level.level === progress2.difficulty);
  }
  function stageAfterWin(run2) {
    const level = levelForReward(run2.runId, run2.round);
    if (level && level.rewards > 0) return "reward";
    return "shop";
  }
  function roundPersistentKey(run2) {
    return `${run2.runId}-${run2.round}`;
  }
  function createLevels(info) {
    return info.map(([rewards, collection], level) => ({
      level,
      rewards,
      tileItems: collection.flatMap(
        (cards, i2) => cards.flatMap(
          (card, j) => Array.from({ length: ITEM_POOL_SIZE }, (_, k) => ({
            id: `${level}-${i2}-${j}-${k}`,
            cardId: card.id,
            type: "tile",
            cost: ITEM_COST + Math.floor((isSuit(card.id) ? 1 : level - 1) / 2)
          }))
        )
      )
    }));
  }
  function getLevels(runId) {
    const rnd = new a(runId);
    const nonBlackDragons = dragons.filter((c2) => c2.rank !== "k");
    const blackDragons = dragons.filter((c2) => c2.rank === "k");
    const blueShadow = shadows.find((c2) => c2.rank === "b");
    const redShadow = shadows.find((c2) => c2.rank === "r");
    const greenShadow = shadows.find((c2) => c2.rank === "g");
    const [first1, first2, first3, first4] = shuffle(
      [rabbits, frogs, lotuses, sparrows],
      rnd
    );
    const [second1, second2, second3, second4] = shuffle(
      [flowers, mutations, taijitu, phoenixes],
      rnd
    );
    const [third1, third2, third3, third4] = shuffle(
      [elements, gems, jokers, blackDragons],
      rnd
    );
    const [extra1, extra2, extra3] = shuffle([bams, cracks, dots], rnd);
    return createLevels([
      [0, [bams, cracks, dots]],
      [winds.length, [winds]],
      [1, [nonBlackDragons]],
      [1, [first1]],
      [1, [first2]],
      [1, [first3]],
      [1, [first4]],
      [1, [[redShadow]]],
      [1, [second1]],
      [1, [second2]],
      [1, [second3]],
      [1, [second4]],
      [1, [[blueShadow]]],
      [1, [third1]],
      [1, [third2]],
      [1, [third3]],
      [1, [third4]],
      [1, [[greenShadow]]],
      [0, [extra1]],
      [0, [extra2]],
      [0, [extra3]],
      [0, []],
      [0, []],
      [0, []]
    ]);
  }
  function boughtCount(run2, cardId) {
    return run2.items.filter((item) => item.cardId === cardId && !item.reward).length;
  }
  function remainingCopies(run2, cardId) {
    return Math.max(0, MAX_COPIES_PER_CARD - boughtCount(run2, cardId));
  }
  function openedPool(run2, levels, round) {
    const itemIds = new Set(run2.items.map((item) => item.id));
    const unlocked = unlockedLevel(round);
    const obtained = new Set(run2.items.map((item) => item.cardId));
    const unused = /* @__PURE__ */ new Map();
    const any = /* @__PURE__ */ new Map();
    const cardIds = [];
    for (const level of levels) {
      if (level.level > unlocked) continue;
      const opened = level.tileItems.some(
        (item) => isSuit(item.cardId) || obtained.has(item.cardId)
      );
      if (!opened) continue;
      for (const item of level.tileItems) {
        if (!any.has(item.cardId)) {
          any.set(item.cardId, item);
          cardIds.push(item.cardId);
          unused.set(item.cardId, []);
        }
        if (!itemIds.has(item.id)) unused.get(item.cardId).push(item);
      }
    }
    return { cardIds, unused, any };
  }
  function generateItems(run2, levels) {
    var _a, _b, _c;
    const runId = run2.runId;
    const round = ((_a = run2.freeze) == null ? void 0 : _a.round) || run2.round;
    const reroll = ((_b = run2.freeze) == null ? void 0 : _b.reroll) || run2.reroll;
    const key = `${runId}-${round}-${reroll}`;
    const pool = openedPool(run2, levels, round);
    if (!pool.cardIds.length) return [];
    if (run2.offerKey !== key) {
      const rng = new a(`items-${key}`);
      const picked = [];
      for (const cardId of shuffle(pool.cardIds, rng)) {
        if (picked.length >= ITEM_COUNT) break;
        if (remainingCopies(run2, cardId) <= 0) continue;
        picked.push(cardId);
      }
      run2.offerKey = key;
      run2.offerIds = picked;
    }
    const items = [];
    for (const cardId of (_c = run2.offerIds) != null ? _c : []) {
      const next = offerItem(run2, cardId, pool);
      if (next) items.push(next);
    }
    return items;
  }
  function replaceBoughtOffer(run2, cardId) {
    var _a, _b, _c;
    const offer = run2.offerIds;
    if (!offer) return;
    const index = offer.indexOf(cardId);
    if (index < 0) return;
    const round = ((_a = run2.freeze) == null ? void 0 : _a.round) || run2.round;
    const reroll = ((_b = run2.freeze) == null ? void 0 : _b.reroll) || run2.reroll;
    const pool = openedPool(run2, getLevels(run2.runId), round);
    const taken = new Set(offer.filter((id) => id !== cardId));
    const rng = new a(`${run2.runId}-${round}-${reroll}-buy-${run2.items.length}`);
    const order = shuffle(pool.cardIds, rng);
    const next = (_c = order.find((id) => id !== cardId && !taken.has(id) && remainingCopies(run2, id) > 0)) != null ? _c : order.find((id) => !taken.has(id) && remainingCopies(run2, id) > 0);
    if (!next || next === cardId) return;
    const updated = offer.slice();
    updated[index] = next;
    run2.offerIds = updated;
  }
  function offerItem(run2, cardId, pool) {
    const left = pool.unused.get(cardId);
    if (left == null ? void 0 : left.length) return left[0];
    const template = pool.any.get(cardId);
    if (!template || remainingCopies(run2, cardId) <= 0) return template;
    return { ...template, id: `${template.id}#${boughtCount(run2, cardId)}` };
  }
  function mergeCounts(count, path) {
    const order = ["bone", ...PATHS[path]];
    const newCount = { ...count };
    for (const [i2, material] of order.entries()) {
      const next = order[i2 + 1];
      if (!next) continue;
      if (!newCount[material]) continue;
      while (newCount[material] >= 3) {
        newCount[material] = (newCount[material] || 0) - 3;
        newCount[next] = (newCount[next] || 0) + 1;
        if (newCount[material] === 0) {
          delete newCount[material];
        }
      }
    }
    return newCount;
  }
  function getNextMaterials(tiles2, path) {
    const count = c(tiles2, (tile) => tile.material);
    count.bone = (count.bone || 0) + 1;
    const newCount = mergeCounts(count, path);
    const result = [];
    for (const [material, count2] of t$1(newCount)) {
      for (let i2 = 0; i2 < count2; i2++) {
        result.push(material);
      }
    }
    return result;
  }
  function getNextMaterial(tiles2, path) {
    const materials = getNextMaterials(tiles2, path);
    return materials[materials.length - 1];
  }
  function getTransformation(tiles2, path) {
    const nextMaterials = getNextMaterials(tiles2, path);
    const currentMaterials = tiles2.map((tile) => tile.material);
    const updates = {};
    const removes = [];
    let adds = false;
    for (const [index, tile] of tiles2.entries()) {
      const mat = nextMaterials[index];
      if (!mat) {
        removes.push(tile.id);
        continue;
      }
      if (mat !== tile.material) {
        updates[tile.id] = mat;
      }
    }
    for (const [index, _] of nextMaterials.entries()) {
      if (!currentMaterials[index]) adds = true;
    }
    return { adds, updates, removes };
  }
  function buyTile({
    run: run2,
    item,
    deck: deck2,
    reward = false
  }) {
    const cost = reward ? 0 : item.cost;
    const money = run2.money;
    if (cost > money) throw Error("You don't have enough money");
    if (!reward && boughtCount(run2, item.cardId) >= MAX_COPIES_PER_CARD) {
      throw Error("Already bought 27 of this tile");
    }
    batch(() => {
      run2.money = money - cost;
      run2.items.push(reward ? { ...item, reward: true } : item);
      const id = nanoid();
      deck2.set(id, { id, material: "bone", cardId: item.cardId });
      if (!reward) replaceBoughtOffer(run2, item.cardId);
    });
    if (!reward) {
      play("coin2");
      captureEvent("tile_bought", { cardId: item.cardId });
    }
  }
  function upgradeTile({
    run: run2,
    item,
    deck: deck2,
    path
  }) {
    const cost = item.cost;
    const money = run2.money;
    if (cost > money) throw Error("You don't have enough money");
    if (boughtCount(run2, item.cardId) >= MAX_COPIES_PER_CARD) {
      throw Error("Already bought 27 of this tile");
    }
    batch(() => {
      run2.money = money - cost;
      run2.items.push(item);
      const { updates, removes } = getTransformation(
        deck2.filterBy({ cardId: item.cardId }),
        path
      );
      for (const [id, material] of t$1(updates)) {
        deck2.set(id, { id, material, cardId: item.cardId });
      }
      for (const id of removes) {
        deck2.del(id);
      }
      replaceBoughtOffer(run2, item.cardId);
    });
    play("coin2");
    captureEvent("tile_upgraded", { cardId: item.cardId });
  }
  const GAME_STATE_NAMESPACE = "game-state-v4";
  function createGameState(params) {
    return createPersistantMutable({
      namespace: GAME_STATE_NAMESPACE,
      init: () => initialGameState(params.id())
    });
  }
  function initialGameState(id) {
    return {
      points: 0,
      coins: 0,
      time: 0,
      pause: false,
      tutorialStep: id === `${TUTORIAL_SEED}-1` ? 1 : void 0
    };
  }
  const SANDBOXES = {
    wind: {
      tiles: [
        { cardId: "dot1", x: 0, y: 0, z: 0 },
        { cardId: "winde", x: 2, y: 0, z: 0 },
        { cardId: "winde", x: 0, y: 2, z: 0 },
        { cardId: "winde", x: 2, y: 2, z: 0 },
        { cardId: "windn", x: 4, y: 2, z: 0 },
        { cardId: "winde", x: 2, y: 0, z: 1 },
        { cardId: "dot1", x: 0, y: 2, z: 1 },
        { cardId: "windn", x: 2, y: 2, z: 1 }
      ],
      points: 20
    },
    dragon: {
      tiles: [
        { cardId: "dot1", x: 0, y: 0, z: 0 },
        { cardId: "crack1", x: 2, y: 0, z: 0 },
        { cardId: "crack1", x: 4, y: 0, z: 0 },
        { cardId: "dragonr", x: 6, y: 0, z: 0 },
        { cardId: "crack2", x: 0, y: 2, z: 0 },
        { cardId: "crack2", x: 2, y: 2, z: 0 },
        { cardId: "dot1", x: 4, y: 2, z: 0 },
        { cardId: "bam3", x: 6, y: 2, z: 0 },
        { cardId: "crack7", x: 2, y: 0, z: 1 },
        { cardId: "crack7", x: 4, y: 0, z: 1 },
        { cardId: "bam3", x: 0, y: 2, z: 1 },
        { cardId: "dragonr", x: 2, y: 2, z: 1 }
      ],
      points: 26
    },
    rabbit: {
      tiles: [
        { cardId: "dot1", x: 0, y: 0, z: 0 },
        { cardId: "rabbitg", x: 2, y: 0, z: 0 },
        { cardId: "winds", x: 4, y: 0, z: 0 },
        { cardId: "dot1", x: 6, y: 0, z: 0 },
        { cardId: "rabbitb", x: 0, y: 2, z: 0 },
        { cardId: "rabbitr", x: 2, y: 2, z: 0 },
        { cardId: "rabbitg", x: 4, y: 2, z: 0 },
        { cardId: "rabbitb", x: 6, y: 2, z: 0 },
        { cardId: "rabbitr", x: 2, y: 0, z: 1 },
        { cardId: "dot1", x: 6, y: 0, z: 1 },
        { cardId: "winds", x: 4, y: 2, z: 1 },
        { cardId: "dot1", x: 0, y: 2, z: 1 }
      ],
      points: 22
    },
    sparrow: {
      tiles: [
        { cardId: "dot1", x: 0, y: 0, z: 0 },
        { cardId: "dot1", x: 2, y: 0, z: 0 },
        { cardId: "sparrowb", x: 4, y: 0, z: 0 },
        { cardId: "sparrowb", x: 6, y: 0, z: 0 },
        { cardId: "sparrowg", x: 0, y: 2, z: 0 },
        { cardId: "sparrowb", x: 2, y: 2, z: 0 },
        { cardId: "bam3", x: 4, y: 2, z: 0 },
        { cardId: "winds", x: 6, y: 2, z: 0 },
        { cardId: "sparrowg", x: 0, y: 0, z: 1 },
        { cardId: "sparrowb", x: 2, y: 0, z: 1 },
        { cardId: "bam3", x: 4, y: 0, z: 1 },
        { cardId: "winds", x: 6, y: 0, z: 1 },
        { cardId: "bam8", x: 2, y: 2, z: 1 },
        { cardId: "bam8", x: 4, y: 2, z: 1 }
      ],
      points: 24
    },
    frog: {
      tiles: [
        { cardId: "bam1", x: 0, y: 0, z: 0 },
        { cardId: "dot7", x: 2, y: 0, z: 0 },
        { cardId: "dot7", x: 4, y: 0, z: 0 },
        { cardId: "crack2", x: 6, y: 0, z: 0 },
        { cardId: "frogr", x: 0, y: 2, z: 0 },
        { cardId: "frogg", x: 2, y: 2, z: 0 },
        { cardId: "bam1", x: 4, y: 2, z: 0 },
        { cardId: "crack2", x: 6, y: 2, z: 0 },
        { cardId: "winds", x: 0, y: 0, z: 1 },
        { cardId: "frogg", x: 2, y: 0, z: 1 },
        { cardId: "winds", x: 4, y: 0, z: 1 },
        { cardId: "frogr", x: 0, y: 2, z: 1 }
      ],
      points: 20
    },
    lotus: {
      tiles: [
        { cardId: "crack1", x: 0, y: 0, z: 0 },
        { cardId: "dot1", x: 2, y: 0, z: 0 },
        { cardId: "bam1", x: 4, y: 0, z: 0 },
        { cardId: "crack1", x: 6, y: 0, z: 0 },
        { cardId: "windn", x: 0, y: 2, z: 0 },
        { cardId: "lotusg", x: 2, y: 2, z: 0 },
        { cardId: "lotusg", x: 6, y: 2, z: 0 },
        { cardId: "bam1", x: 0, y: 0, z: 1 },
        { cardId: "windn", x: 4, y: 0, z: 1 },
        { cardId: "dot1", x: 2, y: 2, z: 1 }
      ],
      points: 16
    },
    shadow: {
      tiles: [
        { cardId: "shadowb", x: 0, y: 0, z: 0 },
        { cardId: "dot2", x: 2, y: 0, z: 0 },
        { cardId: "dot2", x: 4, y: 0, z: 0 },
        { cardId: "shadowb", x: 6, y: 0, z: 0 },
        { cardId: "lotusb", x: 0, y: 2, z: 0 },
        { cardId: "lotusb", x: 2, y: 2, z: 0 },
        { cardId: "dragonb", x: 4, y: 2, z: 0 },
        { cardId: "windn", x: 6, y: 2, z: 0 },
        { cardId: "windn", x: 4, y: 0, z: 1 },
        { cardId: "frogb", x: 6, y: 0, z: 1 },
        { cardId: "frogb", x: 4, y: 2, z: 1 },
        { cardId: "dragonb", x: 6, y: 2, z: 1 }
      ],
      points: 120
    },
    taijitu: {
      tiles: [
        { cardId: "sparrowr", x: 0, y: 0, z: 0 },
        { cardId: "crack1", x: 2, y: 0, z: 0 },
        { cardId: "crack1", x: 4, y: 0, z: 0 },
        { cardId: "frogr", x: 6, y: 0, z: 0 },
        { cardId: "sparrowr", x: 0, y: 2, z: 0 },
        { cardId: "dot1", x: 2, y: 2, z: 0 },
        { cardId: "dot1", x: 4, y: 2, z: 0 },
        { cardId: "taijitur", x: 6, y: 2, z: 0 },
        { cardId: "frogr", x: 0, y: 0, z: 1 },
        { cardId: "taijitur", x: 2, y: 0, z: 1 },
        { cardId: "dragonr", x: 2, y: 2, z: 1 },
        { cardId: "dragonr", x: 4, y: 2, z: 1 }
      ],
      points: 228
    },
    mutation: {
      tiles: [
        { cardId: "dot1", x: 0, y: 0, z: 0 },
        { cardId: "bam1", x: 2, y: 0, z: 0 },
        { cardId: "bam1", x: 4, y: 0, z: 0 },
        { cardId: "dot1", x: 6, y: 0, z: 0 },
        { cardId: "dragong", x: 0, y: 2, z: 0 },
        { cardId: "mutation3", x: 2, y: 2, z: 0 },
        { cardId: "lotusb", x: 6, y: 2, z: 0 },
        { cardId: "mutation3", x: 0, y: 0, z: 1 },
        { cardId: "dot2", x: 2, y: 0, z: 1 },
        { cardId: "lotusb", x: 4, y: 0, z: 1 },
        { cardId: "dragong", x: 6, y: 0, z: 1 },
        { cardId: "dot2", x: 0, y: 2, z: 1 }
      ],
      points: 40
    },
    flower: {
      tiles: [
        { cardId: "flower1", x: 0, y: 0, z: 0 },
        { cardId: "dragonr", x: 2, y: 0, z: 0 },
        { cardId: "lotusr", x: 4, y: 0, z: 0 },
        { cardId: "lotusr", x: 6, y: 0, z: 0 },
        { cardId: "flower2", x: 0, y: 2, z: 0 },
        { cardId: "dragonr", x: 2, y: 2, z: 0 },
        { cardId: "lotusg", x: 4, y: 2, z: 0 },
        { cardId: "lotusg", x: 6, y: 2, z: 0 },
        { cardId: "flower1", x: 4, y: 0, z: 1 },
        { cardId: "flower2", x: 4, y: 2, z: 1 }
      ],
      points: 68
    },
    phoenix: {
      tiles: [
        { cardId: "phoenix", x: 0, y: 0, z: 0 },
        { cardId: "bam5", x: 2, y: 0, z: 0 },
        { cardId: "dot4", x: 4, y: 0, z: 0 },
        { cardId: "bam5", x: 6, y: 0, z: 0 },
        { cardId: "crack2", x: 0, y: 2, z: 0 },
        { cardId: "bam3", x: 2, y: 2, z: 0 },
        { cardId: "lotusg", x: 4, y: 2, z: 0 },
        { cardId: "lotusg", x: 6, y: 2, z: 0 },
        { cardId: "phoenix", x: 2, y: 0, z: 1 },
        { cardId: "dot4", x: 4, y: 2, z: 1 },
        { cardId: "crack2", x: 4, y: 0, z: 1 },
        { cardId: "bam3", x: 6, y: 0, z: 1 }
      ],
      points: 108
    },
    element: {
      tiles: [
        { cardId: "frogr", x: 0, y: 0, z: 0 },
        { cardId: "elementr", x: 2, y: 0, z: 0 },
        { cardId: "crack2", x: 4, y: 0, z: 0 },
        { cardId: "crack2", x: 6, y: 0, z: 0 },
        { cardId: "dragonr", x: 0, y: 2, z: 0 },
        { cardId: "crack7", x: 2, y: 2, z: 0 },
        { cardId: "crack7", x: 4, y: 2, z: 0 },
        { cardId: "crack1", x: 6, y: 2, z: 0 },
        { cardId: "windn", x: 2, y: 0, z: 1 },
        { cardId: "windn", x: 0, y: 0, z: 1 },
        { cardId: "frogr", x: 6, y: 0, z: 1 },
        { cardId: "dragonr", x: 2, y: 2, z: 1 },
        { cardId: "elementr", x: 4, y: 2, z: 1 },
        { cardId: "crack1", x: 6, y: 2, z: 1 }
      ],
      points: 182
    },
    gem: {
      tiles: [
        { cardId: "bam2", x: 0, y: 0, z: 0 },
        { cardId: "dot1", x: 2, y: 0, z: 0 },
        { cardId: "gemg", x: 4, y: 0, z: 0 },
        { cardId: "gemg", x: 6, y: 0, z: 0 },
        { cardId: "dot1", x: 0, y: 2, z: 0 },
        { cardId: "flower1", x: 2, y: 2, z: 0, material: "jade" },
        { cardId: "flower1", x: 4, y: 2, z: 0, material: "jade" },
        { cardId: "dragong", x: 4, y: 0, z: 1 },
        { cardId: "dragong", x: 6, y: 0, z: 1 },
        { cardId: "gemb", x: 6, y: 2, z: 0 },
        { cardId: "bam2", x: 2, y: 2, z: 1 },
        { cardId: "gemb", x: 4, y: 2, z: 1 }
      ],
      points: 476
    },
    joker: {
      tiles: [
        { cardId: "elementr", x: 0, y: 0, z: 0 },
        { cardId: "elementr", x: 2, y: 0, z: 0 },
        { cardId: "flower1", x: 0, y: 2, z: 0 },
        { cardId: "dragonr", x: 2, y: 2, z: 0 },
        { cardId: "flower1", x: 4, y: 2, z: 0 },
        { cardId: "elementr", x: 6, y: 2, z: 0 },
        { cardId: "elementr", x: 0, y: 0, z: 1 },
        { cardId: "dragonr", x: 2, y: 0, z: 1 },
        { cardId: "joker", x: 2, y: 2, z: 1 },
        { cardId: "joker", x: 4, y: 2, z: 1 }
      ],
      points: 276
    }
  };
  const GAME_ID = "xiaochuwu";
  const TOKEN_KEY = "whatajong-rank-token-v1";
  const SCORE_UNIT = 1e9;
  const RANK_API_BASE = "http://192.168.0.103:8888";
  let authButton;
  function rankLog(step, detail) {
    if (detail === void 0) console.log("[rank] " + step);
    else console.log("[rank] " + step, detail);
  }
  function request(path, method, body, token) {
    return new Promise((resolve, reject) => {
      if (!wx.request) {
        reject(new Error("排行榜请求失败"));
        return;
      }
      const url = RANK_API_BASE + path;
      rankLog("请求服务器", { method, url, hasToken: !!token });
      wx.request({
        url,
        method,
        data: body,
        header: {
          "Content-Type": "application/json",
          ...token ? { Authorization: `Bearer ${token}` } : {}
        },
        success(res) {
          const payload = res.data;
          rankLog("服务器返回", { url, status: res.statusCode, code: payload == null ? void 0 : payload.code, message: payload == null ? void 0 : payload.message });
          if (!payload || res.statusCode < 200 || res.statusCode >= 300 || payload.code !== 0) {
            reject(new Error((payload == null ? void 0 : payload.message) || "排行榜请求失败"));
            return;
          }
          resolve(payload.data);
        },
        fail(err) {
          rankLog("服务器请求失败", { url, errMsg: err == null ? void 0 : err.errMsg });
          reject(new Error((err == null ? void 0 : err.errMsg) || "排行榜请求失败"));
        }
      });
    });
  }
  function readToken() {
    try {
      const value = wx.getStorageSync(TOKEN_KEY);
      return typeof value === "string" ? value : "";
    } catch (e2) {
      return "";
    }
  }
  function writeToken(token) {
    wx.setStorageSync(TOKEN_KEY, token);
  }
  function clearToken() {
    try {
      wx.removeStorageSync(TOKEN_KEY);
    } catch (e2) {
      wx.setStorageSync(TOKEN_KEY, "");
    }
  }
  function cancelRankAuth() {
    authButton == null ? void 0 : authButton.destroy();
    authButton = void 0;
  }
  function wxLogin() {
    return new Promise((resolve, reject) => {
      if (!wx.login) {
        reject(new Error("微信登录失败"));
        return;
      }
      wx.login({
        success(res) {
          if (res.code) resolve(res.code);
          else reject(new Error("微信登录失败"));
        },
        fail() {
          reject(new Error("微信登录失败"));
        }
      });
    });
  }
  const PRIVACY_HINT = "请先在微信公众平台发布《用户隐私保护指引》。\n路径：设置 → 服务内容声明 → 用户隐私保护指引。\n声明收集「昵称、头像」，用途填排行榜展示，发布后再回来点排行榜。";
  function explainAuthError(errMsg) {
    if (errMsg == null ? void 0 : errMsg.includes("announce your privacy")) return PRIVACY_HINT;
    return "";
  }
  function requirePrivacy() {
    return new Promise((resolve, reject) => {
      if (!wx.requirePrivacyAuthorize) {
        rankLog("基础库没有 requirePrivacyAuthorize");
        resolve();
        return;
      }
      rankLog("请求隐私授权");
      wx.requirePrivacyAuthorize({
        success() {
          rankLog("隐私授权已同意");
          resolve();
        },
        fail(err) {
          rankLog("隐私授权失败", err);
          reject(new Error(explainAuthError(err == null ? void 0 : err.errMsg) || "需要同意隐私保护指引后才能上榜"));
        }
      });
    });
  }
  function profileFrom(user) {
    var _a, _b, _c, _d;
    const nickName = (_b = (_a = user == null ? void 0 : user.nickName) == null ? void 0 : _a.trim()) != null ? _b : "";
    if (!nickName) return void 0;
    return { nickName, avatarUrl: (_d = (_c = user == null ? void 0 : user.avatarUrl) == null ? void 0 : _c.trim()) != null ? _d : "" };
  }
  function requestUserProfile(authLabel) {
    return requirePrivacy().then(() => requestUserProfileAfterPrivacy(authLabel));
  }
  function requestUserProfileAfterPrivacy(authLabel) {
    rankLog("开始获取头像和昵称");
    cancelRankAuth();
    return new Promise((resolve, reject) => {
      let settled = false;
      const finish = (profile, reason) => {
        if (settled) return;
        settled = true;
        cancelRankAuth();
        if (!profile) {
          rankLog("没有拿到头像昵称", reason);
          reject(new Error(explainAuthError(reason) || reason || "需要头像和昵称才能上榜"));
          return;
        }
        rankLog("已拿到头像昵称", { nickName: profile.nickName, avatarUrl: profile.avatarUrl });
        resolve(profile);
      };
      const askButton = () => {
        var _a;
        if (authButton || settled) return;
        if (!wx.createUserInfoButton) {
          rankLog("基础库没有 createUserInfoButton，不会弹出授权按钮");
          finish(void 0, "createUserInfoButton 不存在");
          return;
        }
        const info = wx.getSystemInfoSync();
        const width = Math.min(280, Math.max(180, info.windowWidth - 48));
        const left = (info.windowWidth - width) / 2;
        const top = info.windowHeight * 0.46;
        rankLog("创建授权按钮", { left, top, width, windowWidth: info.windowWidth, windowHeight: info.windowHeight });
        authButton = wx.createUserInfoButton({
          type: "text",
          text: authLabel,
          style: {
            left,
            top,
            width,
            height: 48,
            lineHeight: 48,
            backgroundColor: "#8a5a2c",
            color: "#fffaf3",
            textAlign: "center",
            fontSize: 18,
            borderRadius: 10
          }
        });
        (_a = authButton.show) == null ? void 0 : _a.call(authButton);
        authButton.onTap((res) => {
          rankLog("点击了授权按钮", { errMsg: res.errMsg, userInfo: res.userInfo });
          const hint = explainAuthError(res.errMsg);
          finish(hint ? void 0 : profileFrom(res.userInfo), hint || res.errMsg || "授权按钮没有返回昵称");
        });
      };
      askButton();
      if (!wx.getSetting) {
        rankLog("没有 getSetting，只显示授权按钮");
        return;
      }
      wx.getSetting({
        success(res) {
          var _a;
          const allowed = !!((_a = res.authSetting) == null ? void 0 : _a["scope.userInfo"]);
          rankLog("getSetting", { scopeUserInfo: allowed, authSetting: res.authSetting });
          if (!allowed || !wx.getUserInfo) return;
          wx.getUserInfo({
            lang: "zh_CN",
            success(info) {
              rankLog("getUserInfo 直接返回，这次不会再弹授权框", info.userInfo);
              const profile = profileFrom(info.userInfo);
              if (profile) finish(profile, "");
            },
            fail(err) {
              rankLog("getUserInfo 失败", err);
              const hint = explainAuthError(err == null ? void 0 : err.errMsg);
              if (hint) finish(void 0, hint);
            }
          });
        },
        fail(err) {
          rankLog("getSetting 失败，等待点击授权按钮", err);
        }
      });
    });
  }
  function encodeScore(round, points) {
    const cleared = Math.max(0, Math.floor(round));
    const score = Math.max(0, Math.min(SCORE_UNIT - 1, Math.floor(points)));
    return cleared * SCORE_UNIT + score;
  }
  async function login(profile) {
    rankLog("wx.login");
    const code = await wxLogin();
    rankLog("wx.login 成功", { codeLength: code.length });
    const session = await request(
      "/api/v1/session",
      "POST",
      { code, nickname: profile.nickName, avatarUrl: profile.avatarUrl }
    );
    writeToken(session.token);
    return session;
  }
  async function submitScore(token, profile, round, points) {
    await request(
      "/api/v1/scores",
      "POST",
      {
        gameId: GAME_ID,
        score: encodeScore(round, points),
        board: "all",
        nickname: profile.nickName,
        extras: {
          round: String(Math.max(0, Math.floor(round))),
          points: String(Math.max(0, Math.floor(points))),
          avatar: profile.avatarUrl
        }
      },
      token
    );
  }
  function readEntries(items) {
    return items.map((item) => {
      var _a, _b, _c, _d, _e, _f, _g, _h;
      const round = Number((_a = item.extras) == null ? void 0 : _a.round);
      const points = Number((_b = item.extras) == null ? void 0 : _b.points);
      const score = (_c = item.score) != null ? _c : 0;
      return {
        playerId: (_d = item.playerId) != null ? _d : "",
        name: item.nickname || "玩家",
        round: Number.isFinite(round) && ((_e = item.extras) == null ? void 0 : _e.round) ? round : Math.floor(score / SCORE_UNIT),
        points: Number.isFinite(points) && ((_f = item.extras) == null ? void 0 : _f.points) ? points : score % SCORE_UNIT,
        avatar: (_h = (_g = item.extras) == null ? void 0 : _g.avatar) != null ? _h : ""
      };
    });
  }
  async function fetchBoard(token) {
    var _a;
    const data = await request(`/api/v1/leaderboard?gameId=${GAME_ID}&board=all&limit=20`, "GET", void 0, token);
    return readEntries((_a = data.items) != null ? _a : []);
  }
  async function authorizeAndPublish(standing2, authLabel, onStatus) {
    rankLog("打开排行榜", standing2);
    onStatus == null ? void 0 : onStatus("请点击中间的「授权头像和昵称」");
    const profile = await requestUserProfile(authLabel);
    onStatus == null ? void 0 : onStatus("正在登录并上报成绩…");
    const session = await login(profile);
    rankLog("登录完成，开始上报成绩", { playerId: session.playerId, round: standing2.round, points: standing2.points });
    await submitScore(session.token, profile, standing2.round, standing2.points);
    rankLog("成绩已上报，开始拉取排行榜");
    const entries = await fetchBoard(session.token);
    rankLog("排行榜返回", { count: entries.length });
    return {
      playerId: session.playerId,
      name: profile.nickName,
      avatar: profile.avatarUrl,
      entries
    };
  }
  async function syncStanding(standing2) {
    const token = readToken();
    if (!token) return;
    try {
      await submitScore(token, { nickName: "", avatarUrl: "" }, standing2.round, standing2.points);
    } catch (e2) {
      clearToken();
    }
  }
  var define_ASSET_PACK_default = { "backgrounds/0.webp": "backgrounds/0.jpg", "backgrounds/1.webp": "backgrounds/1.jpg", "backgrounds/2.webp": "backgrounds/2.jpg", "backgrounds/3.webp": "backgrounds/3.jpg", "backgrounds/4.webp": "backgrounds/4.jpg", "backgrounds/5.webp": "backgrounds/5.jpg", "sprites/muzzle.webp": "sprites/muzzle.png", "sprites/smoke.webp": "sprites/smoke.png", "textures/2.webp": "textures/2.jpg", "tiles/bam1.webp": "tiles/bam1.png", "tiles/bam2.webp": "tiles/bam2.png", "tiles/bam3.webp": "tiles/bam3.png", "tiles/bam4.webp": "tiles/bam4.png", "tiles/bam5.webp": "tiles/bam5.png", "tiles/bam6.webp": "tiles/bam6.png", "tiles/bam7.webp": "tiles/bam7.png", "tiles/bam8.webp": "tiles/bam8.png", "tiles/bam9.webp": "tiles/bam9.png", "tiles/crack1.webp": "tiles/crack1.png", "tiles/crack2.webp": "tiles/crack2.png", "tiles/crack3.webp": "tiles/crack3.png", "tiles/crack4.webp": "tiles/crack4.png", "tiles/crack5.webp": "tiles/crack5.png", "tiles/crack6.webp": "tiles/crack6.png", "tiles/crack7.webp": "tiles/crack7.png", "tiles/crack8.webp": "tiles/crack8.png", "tiles/crack9.webp": "tiles/crack9.png", "tiles/dot1.webp": "tiles/dot1.png", "tiles/dot2.webp": "tiles/dot2.png", "tiles/dot3.webp": "tiles/dot3.png", "tiles/dot4.webp": "tiles/dot4.png", "tiles/dot5.webp": "tiles/dot5.png", "tiles/dot6.webp": "tiles/dot6.png", "tiles/dot7.webp": "tiles/dot7.png", "tiles/dot8.webp": "tiles/dot8.png", "tiles/dot9.webp": "tiles/dot9.png", "tiles/dragonb.webp": "tiles/dragonb.png", "tiles/dragong.webp": "tiles/dragong.png", "tiles/dragonk.webp": "tiles/dragonk.png", "tiles/dragonr.webp": "tiles/dragonr.png", "tiles/elementb1.webp": "tiles/elementb1.png", "tiles/elementb2.webp": "tiles/elementb2.png", "tiles/elementg1.webp": "tiles/elementg1.png", "tiles/elementg2.webp": "tiles/elementg2.png", "tiles/elementk1.webp": "tiles/elementk1.png", "tiles/elementk2.webp": "tiles/elementk2.png", "tiles/elementr1.webp": "tiles/elementr1.png", "tiles/elementr2.webp": "tiles/elementr2.png", "tiles/flower1.webp": "tiles/flower1.png", "tiles/flower2.webp": "tiles/flower2.png", "tiles/flower3.webp": "tiles/flower3.png", "tiles/frogb.webp": "tiles/frogb.png", "tiles/frogg.webp": "tiles/frogg.png", "tiles/frogr.webp": "tiles/frogr.png", "tiles/gemb.webp": "tiles/gemb.png", "tiles/gemg.webp": "tiles/gemg.png", "tiles/gemk.webp": "tiles/gemk.png", "tiles/gemr.webp": "tiles/gemr.png", "tiles/joker.webp": "tiles/joker.png", "tiles/lotusb.webp": "tiles/lotusb.png", "tiles/lotusg.webp": "tiles/lotusg.png", "tiles/lotusr.webp": "tiles/lotusr.png", "tiles/mutation1.webp": "tiles/mutation1.png", "tiles/mutation2.webp": "tiles/mutation2.png", "tiles/mutation3.webp": "tiles/mutation3.png", "tiles/phoenix.webp": "tiles/phoenix.png", "tiles/rabbitb.webp": "tiles/rabbitb.png", "tiles/rabbitg.webp": "tiles/rabbitg.png", "tiles/rabbitr.webp": "tiles/rabbitr.png", "tiles/shadowb.webp": "tiles/shadowb.png", "tiles/shadowg.webp": "tiles/shadowg.png", "tiles/shadowr.webp": "tiles/shadowr.png", "tiles/sparrowb.webp": "tiles/sparrowb.png", "tiles/sparrowg.webp": "tiles/sparrowg.png", "tiles/sparrowr.webp": "tiles/sparrowr.png", "tiles/taijitub1.webp": "tiles/taijitub1.png", "tiles/taijitub2.webp": "tiles/taijitub2.png", "tiles/taijitug1.webp": "tiles/taijitug1.png", "tiles/taijitug2.webp": "tiles/taijitug2.png", "tiles/taijitur1.webp": "tiles/taijitur1.png", "tiles/taijitur2.webp": "tiles/taijitur2.png", "tiles/winde.webp": "tiles/winde.png", "tiles/windn.webp": "tiles/windn.png", "tiles/winds.webp": "tiles/winds.png", "tiles/windw.webp": "tiles/windw.png" };
  const TILE_RATIO = 13 / 9;
  const DECK_CAPACITY = 163;
  let FONT = '"Microsoft YaHei", "PingFang SC", sans-serif';
  const DICTS = { zh, en };
  let canvas;
  let ctx;
  let viewW = 390;
  let viewH = 844;
  let safeTop = 0;
  let safeRight = 0;
  let safeBottom = 0;
  let safeLeft = 0;
  let devtools = false;
  let dpr = 1;
  let progress = 0;
  let status = "正在加载牌面…";
  let downloadSpeed = 0;
  let downloadBytes = 0;
  let downloadTotal = 0;
  let speedStamp = 0;
  let speedBytes = 0;
  let audioDownloading = false;
  let booted = false;
  let view = "home";
  let helpStep = 0;
  let helpShown = -1;
  let helpAt = 0;
  let helpScroll = 0;
  let helpScrollMax = 0;
  let helpView = null;
  let helpDragging = false;
  let upgradeItem = null;
  let rewardKey = "";
  let rewardItems = [];
  let rewardCatalog = [];
  let sandboxKey = "";
  let sandboxStarted = 0;
  let sandboxSuit = "";
  let sandboxTarget = 0;
  let sandboxDb = null;
  let sandboxGame = null;
  let hits = [];
  let boardCache = null;
  let lastTap = 0;
  let deckView = null;
  let deckScroll = 0;
  let deckScrollMax = 0;
  let deckDragging = false;
  let deckLastY = 0;
  let shopShown = "";
  let shopAt = 0;
  let shopRowKey = "";
  let shopRowAt = 0;
  const shopTilt = /* @__PURE__ */ new Map();
  let tutorialHighlight = null;
  let tutorialReplay = null;
  let tutorialKey = "";
  let tutorialAt = 0;
  const images = /* @__PURE__ */ new Map();
  let run;
  let game;
  let deck;
  let tiles;
  let globalState;
  let rankPlayerId = "";
  let rankEntries = [];
  let rankMessage = "";
  let rankGen = 0;
  const rankAvatars = /* @__PURE__ */ new Map();
  function roundTitle(round) {
    const copy = text();
    const progress2 = roundProgress(round);
    if (progress2.endless) return fill(copy.common.endlessRound, { round: progress2.stage });
    return fill(copy.common.difficultyRound, {
      difficulty: progress2.difficulty,
      round: progress2.stage
    });
  }
  function plain(value) {
    return value.replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, "").replace(/::\w::/g, "");
  }
  function fill(template, vars) {
    return template.replace(
      /\{\{\s*(\w+)\s*\}\}/g,
      (_, key) => {
        var _a;
        return String((_a = vars[key]) != null ? _a : "");
      }
    );
  }
  function text() {
    return DICTS[resolveLocale(globalState.locale)];
  }
  function boot() {
    canvas = wx.createCanvas();
    ctx = canvas.getContext("2d");
    resize();
    wx.onWindowResize(resize);
    drawLoading();
    try {
      wx.setKeepScreenOn({ keepScreenOn: true });
    } catch (e2) {
    }
    loadAssets("package-assets");
    wx.onTouchStart((event) => {
      var _a, _b;
      const touch = event.touches[0];
      if (!touch || !booted) return;
      const x = (_a = touch.x) != null ? _a : touch.clientX;
      const y2 = (_b = touch.y) != null ? _b : touch.clientY;
      const hit = [...hits].reverse().find(
        (box) => x >= box.x && x <= box.x + box.w && y2 >= box.y && y2 <= box.y + box.h
      );
      if (!hit && !upgradeItem && deckView && x >= deckView.x && x <= deckView.x + deckView.w && y2 >= deckView.y && y2 <= deckView.y + deckView.h) {
        deckDragging = true;
        deckLastY = y2;
        return;
      }
      if (!hit && helpView && x >= helpView.x && x <= helpView.x + helpView.w && y2 >= helpView.y && y2 <= helpView.y + helpView.h) {
        helpDragging = true;
        deckLastY = y2;
        return;
      }
      const now = Date.now();
      if (now - lastTap < 280) return;
      lastTap = now;
      if (!hit) {
        upgradeItem = null;
        return;
      }
      hit.onTap();
    });
    wx.onTouchMove((event) => {
      var _a;
      if (!deckDragging) return;
      const touch = event.touches[0];
      if (!touch) return;
      const y2 = (_a = touch.y) != null ? _a : touch.clientY;
      deckScroll = Math.min(deckScrollMax, Math.max(0, deckScroll - (y2 - deckLastY)));
      deckLastY = y2;
    });
    wx.onTouchMove((event) => {
      var _a;
      if (!helpDragging) return;
      const touch = event.touches[0];
      if (!touch) return;
      const y2 = (_a = touch.y) != null ? _a : touch.clientY;
      helpScroll = Math.min(helpScrollMax, Math.max(0, helpScroll - (y2 - deckLastY)));
      deckLastY = y2;
    });
    wx.onTouchEnd(() => {
      deckDragging = false;
      helpDragging = false;
    });
  }
  function resetDownloadMeter() {
    downloadSpeed = 0;
    downloadBytes = 0;
    downloadTotal = 0;
    speedStamp = 0;
    speedBytes = 0;
  }
  function noteDownload(res) {
    progress = res.progress;
    if (typeof res.totalBytesWritten === "number") downloadBytes = res.totalBytesWritten;
    if (typeof res.totalBytesExpectedToWrite === "number") downloadTotal = res.totalBytesExpectedToWrite;
    const written = res.totalBytesWritten;
    if (typeof written !== "number") return;
    const now = Date.now();
    if (speedStamp <= 0) {
      speedStamp = now;
      speedBytes = written;
      return;
    }
    const dt = (now - speedStamp) / 1e3;
    if (dt < 0.3) return;
    const instant = Math.max(0, written - speedBytes) / dt;
    downloadSpeed = downloadSpeed > 0 ? downloadSpeed * 0.6 + instant * 0.4 : instant;
    speedStamp = now;
    speedBytes = written;
  }
  function formatBytes(bytes) {
    if (bytes >= 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + " MB";
    if (bytes >= 1024) return Math.round(bytes / 1024) + " KB";
    return Math.round(bytes) + " B";
  }
  function formatSpeed(bytesPerSec) {
    if (bytesPerSec <= 0) return "";
    if (bytesPerSec >= 1024 * 1024) return (bytesPerSec / (1024 * 1024)).toFixed(1) + " MB/s";
    if (bytesPerSec >= 1024) return Math.round(bytesPerSec / 1024) + " KB/s";
    return Math.round(bytesPerSec) + " B/s";
  }
  function downloadCaption() {
    const amount = downloadTotal > 0 ? formatBytes(downloadBytes) + " / " + formatBytes(downloadTotal) : "";
    const speed = formatSpeed(downloadSpeed);
    return [amount, speed].filter(Boolean).join("  ");
  }
  function loadAssets(name) {
    var _a;
    resetDownloadMeter();
    const task = wx.loadSubpackage({
      name,
      success() {
        loadImages();
      },
      fail(err) {
        if (name === "package-assets") {
          loadAssets("package-assets/");
          return;
        }
        status = err.errMsg || "资源分包加载失败";
        drawLoading();
      }
    });
    (_a = task == null ? void 0 : task.onProgressUpdate) == null ? void 0 : _a.call(task, (res) => {
      noteDownload(res);
      if (!booted) drawLoading();
    });
  }
  let tilesReady = false;
  function loadImages() {
    const entries = Object.entries(define_ASSET_PACK_default);
    if (!entries.length) {
      finishTiles();
      return;
    }
    let pending = entries.length;
    const timer = setTimeout(finishTiles, 8e3);
    const done = () => {
      pending -= 1;
      if (pending > 0) return;
      clearTimeout(timer);
      finishTiles();
    };
    for (const [file, packed] of entries) {
      const image = wx.createImage();
      image.onload = done;
      image.onerror = done;
      image.src = assetUrl(packed);
      images.set(file, image);
    }
  }
  function finishTiles() {
    if (tilesReady) return;
    tilesReady = true;
    try {
      const family = wx.loadFont(assetUrl("fonts/BraveGates.ttf"));
      if (family) {
        FONT = `"${family}", "Microsoft YaHei", "PingFang SC", sans-serif`;
      }
    } catch (e2) {
    }
    progress = 100;
    createRoot(startGame);
    loadAudio("package-audio");
  }
  function loadAudio(name) {
    var _a;
    audioDownloading = true;
    resetDownloadMeter();
    const task = wx.loadSubpackage({
      name,
      success() {
        audioDownloading = false;
        preloadSounds();
      },
      fail() {
        if (name === "package-audio") loadAudio("package-audio/");
        else audioDownloading = false;
      }
    });
    (_a = task == null ? void 0 : task.onProgressUpdate) == null ? void 0 : _a.call(task, noteDownload);
  }
  function startGame() {
    globalState = createGlobalState();
    run = createRunState();
    deck = createDeckState();
    game = createGameState({ id: () => `${run.runId}-${run.round}` });
    tiles = createTileState({
      id: `${run.runId}-${run.round}`,
      deck: deck.all
    });
    bindVolumes(
      () => globalState.soundVolume,
      () => globalState.musicVolume
    );
    setMusicEnabled(globalState.musicEnabled !== false);
    booted = true;
    setInterval(() => {
      if (run.stage !== "game" || game.pause || game.endCondition) return;
      game.time += 1;
    }, 1e3);
    watchBoardEffects();
    requestAnimationFrame(frame);
  }
  function frame() {
    try {
      syncMusicVolume();
      draw();
    } catch (error) {
      status = error instanceof Error ? error.message : String(error);
      drawLoading();
    }
    requestAnimationFrame(frame);
  }
  function resize() {
    const info = wx.getSystemInfoSync();
    viewW = info.windowWidth;
    viewH = info.windowHeight;
    dpr = Math.min(2, info.pixelRatio || 1);
    coverKey = "";
    tileBlocks.clear();
    devtools = info.platform === "devtools";
    const area = info.safeArea;
    if (area) {
      safeTop = Math.max(0, area.top);
      safeLeft = Math.max(0, area.left);
      safeRight = Math.max(0, viewW - area.right);
      safeBottom = Math.max(0, viewH - area.bottom);
    } else {
      safeTop = 0;
      safeLeft = 0;
      safeRight = 0;
      safeBottom = 0;
    }
    canvas.width = Math.floor(viewW * dpr);
    canvas.height = Math.floor(viewH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function frameBox() {
    const x = Math.max(12, safeLeft);
    const y2 = Math.max(12, safeTop);
    const right = Math.max(12, safeRight);
    const bottom = Math.max(12, safeBottom);
    return {
      x,
      y: y2,
      w: Math.max(80, viewW - x - right),
      h: Math.max(80, viewH - y2 - bottom)
    };
  }
  function sheet(maxWidth = 480) {
    const area = frameBox();
    const w = Math.min(area.w, maxWidth);
    return { x: area.x + (area.w - w) / 2, y: area.y, w, h: area.h };
  }
  function grid(count, box, gap, cols) {
    const columns = Math.max(1, Math.min(count, cols));
    const rows = Math.ceil(count / columns);
    const cellW = (box.w - gap * (columns - 1)) / columns;
    const cellH = (box.h - gap * (rows - 1)) / rows;
    const cells = [];
    for (let index = 0; index < count; index++) {
      const col = index % columns;
      const row = Math.floor(index / columns);
      cells.push({
        x: box.x + col * (cellW + gap),
        y: box.y + row * (cellH + gap),
        w: cellW,
        h: cellH
      });
    }
    return cells;
  }
  function drawLoading() {
    ctx.fillStyle = "#f6f1e6";
    ctx.fillRect(0, 0, viewW, viewH);
    ctx.fillStyle = "#3a2a1a";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `28px ${FONT}`;
    ctx.fillText("消除屋", viewW / 2, viewH / 2 - 36);
    ctx.font = `18px ${FONT}`;
    ctx.fillText(status, viewW / 2, viewH / 2 + 8);
    ctx.fillStyle = "#e4d3b4";
    const barW = Math.min(240, Math.max(80, viewW - 48));
    roundRect(ctx, (viewW - barW) / 2, viewH / 2 + 40, barW, 10, 5);
    ctx.fill();
    ctx.fillStyle = "#3b6ea5";
    roundRect(
      ctx,
      (viewW - barW) / 2,
      viewH / 2 + 40,
      barW * Math.max(0, Math.min(1, progress / 100)),
      10,
      5
    );
    ctx.fill();
    const caption = downloadCaption();
    if (!caption) return;
    ctx.fillStyle = "#6b5b45";
    ctx.font = `14px ${FONT}`;
    ctx.fillText(caption, viewW / 2, viewH / 2 + 68, barW);
  }
  function drawAudioSpeed() {
    const caption = downloadCaption();
    if (!caption) return;
    const label = "音效 " + caption;
    const y2 = viewH - Math.max(16, safeBottom) - 18;
    ctx.font = `14px ${FONT}`;
    const width = Math.min(viewW - 32, ctx.measureText(label).width + 20);
    ctx.fillStyle = "rgba(18,12,8,0.72)";
    roundRect(ctx, (viewW - width) / 2, y2 - 12, width, 24, 8);
    ctx.fill();
    ctx.fillStyle = "#fffaf3";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, viewW / 2, y2, width - 16);
  }
  function draw() {
    hits = [];
    boardCache = null;
    deckView = null;
    helpView = null;
    tutorialHighlight = null;
    tutorialReplay = null;
    const playing = view === "play" && run.stage === "game" && !game.endCondition;
    const song = playing ? "game" : "music";
    if (musicEnabled()) playMusic(song);
    else stopMusic();
    drawCover(view === "play" ? backgroundFile() : "backgrounds/0.webp");
    if (view === "home") drawHome();
    else if (view === "help") drawHelp();
    else if (view === "settings") drawSettings();
    else if (view === "rank") drawRank();
    else if (view === "new") drawNewRun();
    else drawPlay();
    if (audioDownloading) drawAudioSpeed();
  }
  function paintImage(image, dx, dy, dw, dh) {
    if (!image || image.width <= 0 || image.height <= 0 || dw <= 0 || dh <= 0) return;
    if (devtools) {
      ctx.drawImage(image, dx, dy, dw, dh);
      return;
    }
    ctx.drawImage(
      image,
      0,
      0,
      image.width,
      image.height,
      dx,
      dy,
      dw,
      dh
    );
  }
  const BOARD_BACKGROUNDS = 6;
  function backgroundIndex() {
    const rnd = new a(`${run.runId}-${run.round}`);
    return Math.floor(rnd.next() * BOARD_BACKGROUNDS);
  }
  function backgroundFile() {
    return `backgrounds/${backgroundIndex()}.webp`;
  }
  function toggleBoardMusic() {
    if (!globalState) return;
    const on = !musicEnabled();
    globalState.musicEnabled = on;
    setMusicEnabled(on);
    play("click");
  }
  function drawBackgroundButton(x, y2, w, h) {
    if (w < 44 || h < 24) return;
    if (boardTutorialLines().length || game.endCondition) return;
    const copy = text();
    const on = musicEnabled();
    button(x, y2, w, h, on ? copy.common.musicOn : copy.common.musicOff, toggleBoardMusic, on ? "#3b9a36" : "#4c4635");
  }
  let coverCanvas = null;
  let coverKey = "";
  let coverFailed = false;
  function drawCover(file) {
    const image = images.get(file);
    if (!(image == null ? void 0 : image.width)) {
      ctx.fillStyle = "#f4efe4";
      ctx.fillRect(0, 0, viewW, viewH);
      return;
    }
    const shade = backgroundShade();
    const key = [file, image.width, viewW, viewH, shade, dpr].join("|");
    if (coverKey !== key && !coverFailed) {
      if (!coverCanvas || coverCanvas === canvas) {
        const next = wx.createCanvas();
        if (next === canvas) coverFailed = true;
        else coverCanvas = next;
      }
      if (coverCanvas && coverCanvas !== canvas) {
        coverCanvas.width = Math.max(1, Math.floor(viewW * dpr));
        coverCanvas.height = Math.max(1, Math.floor(viewH * dpr));
        const saved = ctx;
        try {
          ctx = coverCanvas.getContext("2d");
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          paintCover(image, shade);
          coverKey = key;
        } finally {
          ctx = saved;
        }
      }
    }
    if (coverCanvas && coverKey === key) {
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(coverCanvas, 0, 0);
      ctx.restore();
      return;
    }
    paintCover(image, shade);
  }
  function paintCover(image, shade) {
    const scale = Math.max(viewW / image.width, viewH / image.height);
    const w = image.width * scale;
    const h = image.height * scale;
    paintImage(image, (viewW - w) / 2, (viewH - h) / 2, w, h);
    if (shade <= 0) return;
    ctx.fillStyle = `rgba(12,8,6,${shade})`;
    ctx.fillRect(0, 0, viewW, viewH);
  }
  function backgroundShade() {
    const value = globalState == null ? void 0 : globalState.backgroundShade;
    if (typeof value !== "number" || Number.isNaN(value)) return 0.42;
    return Math.min(1, Math.max(0, value));
  }
  function drawHome() {
    const box = sheet(420);
    ctx.fillStyle = "#fffaf3";
    ctx.strokeStyle = "rgba(58,42,26,0.45)";
    ctx.lineWidth = 4;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `48px ${FONT}`;
    const titleX = box.x + box.w / 2;
    const titleY = box.y + box.h * 0.16;
    ctx.strokeText("消除屋", titleX, titleY, box.w - 32);
    ctx.fillText("消除屋", titleX, titleY, box.w - 32);
    const copy = text();
    const buttonH = Math.min(64, Math.max(44, box.h * 0.1));
    const buttonW = box.w - 48;
    const x = box.x + 24;
    const y0 = box.y + box.h * 0.24;
    const gap = Math.min(buttonH + 12, box.h * 0.64 / 4);
    menuButton(copy.common.play, "tiles/dragonr.webp", x, y0, buttonW, buttonH, "#9c3b32", () => {
      view = "play";
      play("click");
    });
    menuButton(copy.common.help, "tiles/dragonb.webp", x, y0 + gap, buttonW, buttonH, "#2c80ef", () => {
      helpStep = 0;
      view = "help";
      play("click");
    });
    menuButton(copy.settings.title, "tiles/dragong.webp", x, y0 + gap * 2, buttonW, buttonH, "#3b9a36", () => {
      view = "settings";
      play("click");
    });
    menuButton(copy.leaderboard.title, "tiles/windn.webp", x, y0 + gap * 3, buttonW, buttonH, "#8a5a2c", () => {
      void openRank();
    });
  }
  function standing() {
    const cleared = run.stage === "game" ? run.round - 1 : run.round;
    return { round: Math.max(0, cleared), points: Math.max(0, run.totalPoints) };
  }
  function openRank() {
    const gen = ++rankGen;
    const copy = text();
    cancelRankAuth();
    rankEntries = [];
    rankMessage = copy.leaderboard.loading;
    view = "rank";
    play("click");
    void authorizeAndPublish(standing(), copy.leaderboard.auth, (message) => {
      if (gen !== rankGen) return;
      rankMessage = message;
    }).then((board) => {
      if (gen !== rankGen) return;
      rankPlayerId = board.playerId;
      board.name;
      rankEntries = board.entries;
      rankMessage = "";
    }).catch((error) => {
      if (gen !== rankGen) return;
      rankMessage = error instanceof Error ? error.message : copy.leaderboard.empty;
    });
  }
  function closeRank() {
    rankGen += 1;
    cancelRankAuth();
    view = "home";
    play("click");
  }
  function drawRank() {
    const copy = text();
    const box = sheet(480);
    panel(box.x, box.y, box.w, box.h);
    ctx.fillStyle = "#3a2a1a";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `32px ${FONT}`;
    ctx.fillText(copy.leaderboard.title, box.x + box.w / 2, box.y + 40, box.w - 32);
    if (rankMessage && !rankEntries.length) {
      wrapText(rankMessage, box.x + 28, box.y + 88, box.w - 56, 28, "18px");
    } else drawRankList(box);
    const bw = Math.min(240, box.w - 48);
    button(box.x + (box.w - bw) / 2, box.y + box.h - 72, bw, 48, copy.common.close, closeRank, "#4c4635");
  }
  function drawRankList(box) {
    const copy = text();
    if (!rankEntries.length) {
      ctx.fillStyle = "#3a2a1a";
      ctx.textAlign = "center";
      ctx.font = `20px ${FONT}`;
      ctx.fillText(copy.leaderboard.empty, box.x + box.w / 2, box.y + box.h * 0.45, box.w - 48);
      return;
    }
    const rowH = 48;
    const top = box.y + 72;
    const bottom = box.y + box.h - 88;
    rankEntries.forEach((entry, index) => {
      const y2 = top + index * (rowH + 8);
      if (y2 + rowH > bottom) return;
      const mine = !!rankPlayerId && entry.playerId === rankPlayerId;
      ctx.fillStyle = mine ? "rgba(59,154,54,0.18)" : "rgba(255,250,243,0.72)";
      roundRect(ctx, box.x + 20, y2, box.w - 40, rowH, 10);
      ctx.fill();
      drawRankAvatar(entry.avatar, box.x + 56, y2 + 8, 32);
      ctx.fillStyle = "#3a2a1a";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.font = `18px ${FONT}`;
      ctx.fillText(`${index + 1}`, box.x + 32, y2 + rowH / 2);
      ctx.fillText(entry.name, box.x + 96, y2 + rowH / 2, box.w * 0.28);
      ctx.textAlign = "right";
      const progress2 = entry.round > 0 ? roundTitle(entry.round) : copy.leaderboard.unranked;
      ctx.font = `14px ${FONT}`;
      ctx.fillText(progress2, box.x + box.w - 32, y2 + 16, box.w * 0.42);
      ctx.font = `16px ${FONT}`;
      ctx.fillText(fill(copy.leaderboard.points, { points: entry.points }), box.x + box.w - 32, y2 + 34, box.w * 0.42);
    });
  }
  function drawRankAvatar(url, x, y2, size) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x + size / 2, y2 + size / 2, size / 2, 0, Math.PI * 2);
    ctx.clip();
    const image = rankAvatarImage(url);
    if (image) paintImage(image, x, y2, size, size);
    else {
      ctx.fillStyle = "#d9c7ae";
      ctx.fillRect(x, y2, size, size);
    }
    ctx.restore();
  }
  function rankAvatarImage(url) {
    if (!url) return void 0;
    let image = rankAvatars.get(url);
    if (!image) {
      image = wx.createImage();
      image.src = url;
      rankAvatars.set(url, image);
    }
    return image.width > 0 ? image : void 0;
  }
  function menuButton(label, icon, x, y2, w, h, fillColor, onTap) {
    button(x, y2, w, h, label, onTap, fillColor);
    const image = images.get(icon);
    const iconH = Math.min(44, h - 12);
    const iconW = iconH * (30 / 44);
    if (image == null ? void 0 : image.width) paintImage(image, x + 14, y2 + (h - iconH) / 2, iconW, iconH);
  }
  function drawHelp() {
    var _a;
    const copy = text();
    const steps = ["tiles", "board", "shop", "materials"];
    if (helpShown !== helpStep) {
      helpShown = helpStep;
      helpAt = performance.now();
      helpScroll = 0;
    }
    drawRewardPaper();
    const area = frameBox();
    drawHueButton(area.x, area.y, 108, 40, `× ${copy.common.close}`, "dot", () => {
      view = "home";
      play("click");
    });
    const stage = (_a = steps[helpStep]) != null ? _a : "tiles";
    const titleMotion = revealMotion(helpAt, 400, -28);
    ctx.save();
    ctx.globalAlpha *= titleMotion.alpha;
    ctx.fillStyle = getHueColor("dot")("40");
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `32px ${FONT}`;
    ctx.fillText(copy.tutorial.stages[stage], area.x + area.w / 2, area.y + 66 + titleMotion.y, area.w - 24);
    ctx.restore();
    const content = { x: area.x, y: area.y + 92, w: area.w, h: Math.max(40, area.h - 148) };
    helpView = content;
    ctx.save();
    ctx.beginPath();
    ctx.rect(content.x, content.y, content.w, content.h);
    ctx.clip();
    const contentH = drawHelpBody(stage, content.x + 8, content.y - helpScroll, content.w - 16);
    ctx.restore();
    helpScrollMax = Math.max(0, contentH - content.h);
    helpScroll = Math.min(helpScroll, helpScrollMax);
    if (helpScrollMax > 0) {
      const thumbH = Math.max(28, content.h * (content.h / contentH));
      const thumbY = content.y + (content.h - thumbH) * (helpScroll / helpScrollMax);
      ctx.fillStyle = alpha(getHueColor("dot")("30"), 0.45);
      roundRect(ctx, content.x + content.w - 4, thumbY, 3, thumbH, 2);
      ctx.fill();
    }
    const btnW = Math.min(112, (area.w - 16) / 2);
    const btnY = area.y + area.h - 40;
    drawHueButton(area.x + area.w - btnW * 2 - 8, btnY, btnW, 40, `‹ ${copy.common.prev}`, "dot", () => {
      helpStep = Math.max(0, helpStep - 1);
      play("click");
    }, helpStep === 0);
    drawHueButton(area.x + area.w - btnW, btnY, btnW, 40, `${copy.common.next} ›`, "dot", () => {
      helpStep = Math.min(steps.length - 1, helpStep + 1);
      play("click");
    }, helpStep >= steps.length - 1);
  }
  function drawHelpBody(stage, x, y2, w) {
    if (stage === "tiles") return drawHelpTiles(x, y2, w);
    if (stage === "board") return drawHelpBoard(x, y2, w);
    if (stage === "shop") return drawHelpShop(x, y2, w);
    return drawHelpMaterials(x, y2, w);
  }
  function drawHelpBlock(index, y2, paint) {
    const motion = revealMotion(helpAt + 50 + index * 50, 400, -16);
    ctx.save();
    ctx.globalAlpha *= motion.alpha;
    ctx.translate(0, motion.y);
    const height = paint();
    ctx.restore();
    return height;
  }
  function drawHelpTiles(x, y2, w) {
    const copy = text().tutorial;
    let cursor = y2;
    cursor += drawHelpBlock(0, cursor, () => drawHelpParagraph(copy.tiles1, x, cursor, w)) + 16;
    cursor += drawHelpBlock(1, cursor, () => {
      const textH = drawHelpParagraph(copy.tiles2, x, cursor, w);
      return textH + 8 + drawHelpPair(x, cursor + textH + 8, w, "bam8", "bam8");
    }) + 16;
    cursor += drawHelpBlock(2, cursor, () => {
      const textH = drawHelpParagraph(copy.tiles3, x, cursor, w);
      return textH + 8 + drawHelpFreeDiagram(x, cursor + textH + 8, w);
    }) + 16;
    cursor += drawHelpBlock(3, cursor, () => {
      const textH = drawHelpParagraph(copy.tiles4, x, cursor, w);
      return textH + 8 + drawHelpScoreRow(x, cursor + textH + 8, w, copy.tiles5);
    });
    return cursor - y2;
  }
  function drawHelpBoard(x, y2, w) {
    const copy = text().tutorial;
    let cursor = y2;
    const sections = [copy.board1, copy.board2, copy.board3];
    sections.forEach((source, index) => {
      cursor += drawHelpBlock(index, cursor, () => {
        const textH = drawHelpParagraph(source, x, cursor, w);
        const statY = cursor + textH + 8;
        if (index === 0) {
          const col = Math.min(120, (w - 12) / 2);
          drawStat(x + (w - col * 2 - 12) / 2, statY, col, text().common.points, "100", "bam", "help-points");
          drawStat(x + (w - col * 2 - 12) / 2 + col + 12, statY, col, text().common.penalty, "100", "black", "help-time");
        } else if (index === 1) {
          const col = Math.min(120, w);
          drawStat(x + (w - col) / 2, statY, col, text().common.coins, "3", "crack", "help-coins");
        } else {
          const col = Math.min(120, w);
          drawStat(x + (w - col) / 2, statY, col, text().common.moves, "4", "dot", "help-moves");
        }
        return textH + 8 + 50;
      }) + 18;
    });
    return cursor - y2;
  }
  function drawHelpShop(x, y2, w) {
    const copy = text().tutorial;
    let cursor = y2;
    cursor += drawHelpBlock(0, cursor, () => {
      const textH = drawHelpParagraph(copy.shop1, x, cursor, w);
      const tileW = 40;
      const rowY = cursor + textH + 8;
      const gap = 28;
      const itemW = tileW + 8;
      const left = x + (w - itemW * 2 - gap) / 2;
      const rowH = drawHelpOffer("bam1", 3, left, rowY, tileW);
      drawHelpOffer("dragonr", 3, left + itemW + gap, rowY, tileW);
      return textH + 8 + rowH;
    }) + 16;
    cursor += drawHelpBlock(1, cursor, () => {
      const textH = drawHelpParagraph(copy.shop2, x, cursor, w);
      return textH + 8 + drawHelpAction("dice", "bam", x, cursor + textH + 8, w);
    }) + 16;
    cursor += drawHelpBlock(2, cursor, () => {
      const textH = drawHelpParagraph(copy.shop3, x, cursor, w);
      return textH + 8 + drawHelpAction("snow", "dot", x, cursor + textH + 8, w);
    });
    return cursor - y2;
  }
  function drawHelpMaterials(x, y2, w) {
    const copy = text();
    let cursor = y2;
    cursor += drawHelpBlock(0, cursor, () => drawHelpParagraph(copy.tutorial.material1, x, cursor, w)) + 12;
    const rows = [
      ["b", "dot1", "topaz", "sapphire"],
      ["g", "dot1", "jade", "emerald"],
      ["r", "dot1", "garnet", "ruby"],
      ["k", "windw", "quartz", "obsidian"]
    ];
    rows.forEach((row, index) => {
      cursor += drawHelpBlock(index + 1, cursor, () => drawHelpMaterial(x, cursor, w, row[0], row[1], row[2], row[3])) + 10;
    });
    return cursor - y2;
  }
  function drawHelpMaterial(x, y2, w, color2, cardId, first, second) {
    const copy = text();
    const hue = hueFromColor(color2);
    const tileW = 26;
    const tileH = tileW * TILE_RATIO;
    const textH = 18 + 4 + 36;
    const h = Math.max(tileH, textH) + 20;
    ctx.fillStyle = alpha(getHueColor(hue)("60"), 0.2);
    roundRect(ctx, x, y2, w, h, 8);
    ctx.fill();
    ctx.fillStyle = getHueColor(hue)("40");
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.font = `18px ${FONT}`;
    ctx.fillText(copy.color[color2], x + 12, y2 + 10, w * 0.45);
    drawHelpParagraph(copy.tutorial.material[color2], x + 12, y2 + 32, w - tileW * 3 - 36, 14);
    const tilesX = x + w - 12 - tileW * 3 - 12;
    const tileY = y2 + (h - tileH) / 2;
    ["bone", first, second].forEach((material, index) => {
      drawHelpTile(cardId, tilesX + index * (tileW + 6), tileY, tileW, material, 5);
    });
    return h;
  }
  function drawHelpParagraph(source, x, y2, w, size = 16) {
    ctx.font = `${size}px ${FONT}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    const lines = wrapTutorial(tutorialPieces(source), w);
    const lineH = size * 1.35;
    lines.forEach((line, index) => {
      let cursor = x;
      for (const piece of line.pieces) {
        ctx.fillStyle = piece.hue ? getHueColor(piece.hue)("40") : getHueColor("dot")("30");
        ctx.fillText(piece.text, cursor, y2 + index * lineH);
        cursor += ctx.measureText(piece.text).width;
      }
    });
    return Math.max(lineH, lines.length * lineH);
  }
  function drawHelpTile(cardId, x, y2, width, material = "bone", rotate = 0, highlight = false) {
    const height = width * TILE_RATIO;
    ctx.save();
    ctx.translate(x + width / 2, y2 + height / 2);
    ctx.rotate(rotate * Math.PI / 180);
    drawLooseTile(cardId, -width / 2, -height / 2, width, material);
    if (highlight) {
      ctx.globalAlpha = 0.4;
      ctx.fillStyle = getHueColor("bam")("60");
      roundRect(ctx, -width / 2, -height / 2, width, height, Math.max(2, width / 10));
      ctx.fill();
    }
    ctx.restore();
  }
  function drawHelpPair(x, y2, w, left, right) {
    const tileW = 36;
    const gap = 14;
    const origin = x + (w - tileW * 2 - gap) / 2;
    drawHelpTile(left, origin, y2, tileW, "bone", -10);
    drawHelpTile(right, origin + tileW + gap, y2, tileW, "bone", 7);
    return tileW * TILE_RATIO;
  }
  function drawHelpFreeDiagram(x, y2, w) {
    const tileW = Math.min(34, (w - 8) / 4);
    const tileH = tileW * TILE_RATIO;
    const left = x + (w - tileW * 4) / 2;
    const top = [["dot6", true], ["crack2", false], ["crack2", false], ["dot6", true]];
    top.forEach(([cardId, highlight], index) => drawHelpTile(cardId, left + index * tileW, y2, tileW, "bone", 0, highlight));
    const rowY = y2 + tileH;
    [["dot1", true], ["bam7", false], ["crack8", false]].forEach(([cardId, highlight], index) => {
      drawHelpTile(cardId, left + index * tileW, rowY, tileW, "bone", 0, highlight);
    });
    const side = tileH / 10;
    drawHelpTile("dot1", left + tileW * 3 - (tileW * 1.5 - side), rowY - (tileW - side), tileW, "bone", 0, true);
    return tileH * 2;
  }
  function drawHelpScoreRow(x, y2, w, label) {
    const tileW = 36;
    const gap = 12;
    const textW = 72;
    const origin = x + (w - tileW * 2 - gap * 2 - textW) / 2;
    drawHelpTile("dot1", origin, y2, tileW, "bone", -10);
    drawHelpTile("dot1", origin + tileW + gap, y2, tileW, "bone", 7);
    ctx.fillStyle = getHueColor("dot")("40");
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.font = `20px ${FONT}`;
    ctx.fillText(label, origin + tileW * 2 + gap * 2, y2 + tileW * TILE_RATIO / 2);
    return tileW * TILE_RATIO;
  }
  function drawHelpOffer(cardId, cost, x, y2, tileW) {
    const tileH = tileW * TILE_RATIO;
    const side = tileH / 10;
    ctx.save();
    ctx.translate(x + tileW / 2, y2 + tileH / 2);
    ctx.rotate(-4 * Math.PI / 180);
    drawTilePair(cardId, -40 / 2, -57.77777777777778 / 2, tileW);
    ctx.restore();
    const label = `$${cost}`;
    ctx.font = `13px ${FONT}`;
    const pillW = Math.max(28, ctx.measureText(label).width + 14);
    drawCoinsPill(x + (tileW + side - pillW) / 2, y2 + tileH + side + 6, label);
    return tileH + side + 26;
  }
  function drawHelpAction(kind, hue, x, y2, w) {
    const tileW = 40;
    const tileH = tileW * TILE_RATIO;
    const left = x + (w - tileW) / 2;
    drawShopIcon(left, y2, tileW, tileH, hue, kind);
    ctx.font = `13px ${FONT}`;
    const pillW = Math.max(28, ctx.measureText("$0").width + 14);
    drawCoinsPill(x + (w - pillW) / 2, y2 + tileH + 8, "$0");
    return tileH + 28;
  }
  function drawHueButton(x, y2, w, h, label, hue, onTap, disabled = false) {
    const shade = getHueColor(hue);
    ctx.save();
    ctx.globalAlpha *= disabled ? 0.35 : 1;
    const gradient = ctx.createLinearGradient(x, y2, x, y2 + h);
    gradient.addColorStop(0, alpha(shade("50"), 0.7));
    gradient.addColorStop(1, alpha(shade("40"), 0.95));
    ctx.fillStyle = gradient;
    roundRect(ctx, x, y2, w, h, 12);
    ctx.fill();
    ctx.strokeStyle = shade("30");
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = shade("90");
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `16px ${FONT}`;
    ctx.fillText(label, x + w / 2, y2 + h / 2, w - 12);
    ctx.restore();
    if (!disabled) hits.push({ x, y: y2, w, h, onTap });
  }
  function drawSettings() {
    const copy = text();
    const box = sheet(480);
    panel(box.x, box.y, box.w, box.h);
    ctx.fillStyle = "#3a2a1a";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `32px ${FONT}`;
    ctx.fillText(copy.settings.title, box.x + box.w / 2, box.y + 40, box.w - 32);
    const row = { x: box.x + 20, w: box.w - 40 };
    volumeRow(copy.settings.soundVolume, box.y + box.h * 0.28, globalState.soundVolume, (value) => {
      globalState.soundVolume = value;
      play("click2");
    }, row);
    volumeRow(copy.settings.musicVolume, box.y + box.h * 0.38, globalState.musicVolume, (value) => {
      globalState.musicVolume = value;
    }, row);
    volumeRow(copy.settings.background, box.y + box.h * 0.52, backgroundShade(), (value) => {
      globalState.backgroundShade = value;
    }, row);
    const locale = resolveLocale(globalState.locale);
    const localeLabel = locale === "zh" ? "中文" : "English";
    button(row.x, box.y + box.h * 0.66, row.w, 52, `${copy.settings.language}：${localeLabel}`, () => {
      var _a;
      const order = ["zh", "en"];
      const next = (_a = order[(order.indexOf(locale) + 1) % order.length]) != null ? _a : "zh";
      globalState.locale = next;
      play("click");
    }, "#2c80ef");
    button(row.x, box.y + box.h - 72, row.w, 52, copy.common.close, () => {
      view = "home";
      play("click");
    }, "#4c4635");
  }
  function volumeRow(label, y2, value, onChange, row) {
    ctx.fillStyle = "#3a2a1a";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.font = `20px ${FONT}`;
    ctx.fillText(`${label}  ${Math.round(value * 100)}`, row.x, y2, Math.max(20, row.w - 116));
    button(row.x + row.w - 108, y2 - 20, 48, 40, "-", () => {
      onChange(Math.max(0, Math.round((value - 0.1) * 10) / 10));
    }, "#4c4635");
    button(row.x + row.w - 52, y2 - 20, 48, 40, "+", () => {
      onChange(Math.min(1, Math.round((value + 0.1) * 10) / 10));
    }, "#3b9a36");
  }
  function drawNewRun() {
    const copy = text();
    const box = frameBox();
    panel(box.x, box.y, box.w, box.h);
    ctx.fillStyle = "#3a2a1a";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `32px ${FONT}`;
    ctx.fillText(copy.newRun.title, box.x + box.w / 2, box.y + 36, box.w - 32);
    const choices = [
      [copy.newRun.tutorial.title, copy.newRun.tutorial.description, TUTORIAL_SEED, "#4c4635"],
      [copy.newRun.gentle.title, copy.newRun.gentle.description, `E-${nanoid()}`, "#3b9a36"],
      [copy.newRun.challenging.title, copy.newRun.challenging.description, `M-${nanoid()}`, "#2c80ef"],
      [copy.newRun.hardcore.title, copy.newRun.hardcore.description, `H-${nanoid()}`, "#9c3b32"]
    ];
    const list = { x: box.x + 16, y: box.y + 64, w: box.w - 32, h: box.h - 144 };
    const cols = list.h >= list.w ? 1 : 4;
    const cards = grid(choices.length, list, 10, cols);
    choices.forEach((choice, index) => {
      const card = cards[index];
      button(card.x, card.y, card.w, card.h, "", () => beginRun(choice[2]), choice[3]);
      wrapText(choice[0], card.x + 12, card.y + 16, card.w - 24, 26, "20px", "#fffaf3");
      wrapText(choice[1], card.x + 12, card.y + Math.min(78, card.h * 0.42), card.w - 24, 20, "15px", "#fffaf3");
    });
    button(box.x + 16, box.y + box.h - 64, Math.min(140, box.w - 32), 48, copy.common.close, () => {
      view = "home";
      play("click");
    }, "#4c4635");
  }
  function beginRun(seed) {
    batch(() => {
      setMutable(run, initialRunState(seed));
      initializeDeckState(deck);
      const key = `${run.runId}-${run.round}`;
      initializeTileState(key, deck.all, tiles);
      setMutable(game, initialGameState(key));
    });
    upgradeItem = null;
    rewardKey = "";
    sandboxKey = "";
    view = "play";
    play("click");
  }
  function drawPlay() {
    if (run.stage === "intro") {
      drawIntro();
      return;
    }
    if (run.stage === "reward") {
      drawReward();
      return;
    }
    if (run.stage === "shop") {
      drawShop();
      return;
    }
    if (run.stage === "end") {
      drawEnd();
      return;
    }
    advanceBoardTutorial();
    updateShake();
    drawBoard();
    drawComboBanner();
    drawHud();
    if (!game.endCondition) drawBoardTutorial();
    if (game.endCondition) drawGameOver();
  }
  function drawIntro() {
    const copy = text();
    const box = sheet(520);
    panel(box.x, box.y, box.w, box.h);
    ctx.fillStyle = "#3a2a1a";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `36px ${FONT}`;
    ctx.fillText(copy.mode.title, box.x + box.w / 2, box.y + 48, box.w - 32);
    wrapText(
      [copy.intro.goal, copy.intro.difficulty, copy.intro.upgrade].join("\n"),
      box.x + 24,
      box.y + 88,
      box.w - 48,
      32,
      "20px"
    );
    const bw = Math.min(240, box.w - 48);
    button(box.x + (box.w - bw) / 2, box.y + box.h - 88, bw, 56, copy.intro.start, () => {
      run.difficulty = "medium";
      run.stage = "game";
      play("click");
    }, "#2c80ef");
  }
  function advanceBoardTutorial() {
    if (game.tutorialStep == null) return;
    const deleted = tiles.filterBy({ deleted: true }).length;
    const step = game.tutorialStep;
    if (step === 3 && deleted > 0 || step === 4 && deleted > 10) {
      game.tutorialStep = step + 1;
    }
  }
  function boardTutorialLines() {
    const copy = text().tutorial;
    const step = game.tutorialStep;
    if (step === 1) return [copy.tiles1];
    if (step === 2) return [copy.tiles2, copy.tiles3];
    if (step === 5) return [copy.board1];
    if (step === 6) return [copy.board2, copy.board3];
    if (step === 7) return [copy.board4, copy.board5];
    return [];
  }
  function drawBoardTutorial() {
    const lines = boardTutorialLines();
    if (!lines.length) return;
    drawTutorialWash(`board-${game.tutorialStep}`, lines, () => {
      var _a;
      game.tutorialStep = ((_a = game.tutorialStep) != null ? _a : 0) + 1;
    });
  }
  const TOP_CHROME = 56;
  const BOTTOM_CHROME = 116;
  const SIDE_CHROME = 156;
  const STAT_ANIM = 200;
  const statAnims = /* @__PURE__ */ new Map();
  function leaveBoard() {
    view = "home";
    play("click");
  }
  function moveUrgency() {
    const pairs = countMoves();
    const alive = tiles.filterBy({ deleted: false }).length;
    if (alive <= 6) return "normal";
    if (pairs <= 1) return "urgent";
    if (pairs <= 2) return "moderate";
    if (pairs <= 3) return "mild";
    return "normal";
  }
  function statClock(key, value) {
    const now = performance.now();
    const prev = statAnims.get(key);
    if (!prev || prev.value !== value) {
      statAnims.set(key, { value, at: now });
      return now;
    }
    return prev.at;
  }
  function bounceEase(t2) {
    const stops = [
      [0, 0],
      [0.255, 0.417],
      [0.494, 0.867],
      [0.577, 1],
      [0.651, 0.925],
      [0.686, 0.908],
      [0.722, 0.902],
      [0.782, 0.916],
      [0.921, 0.988],
      [1, 1]
    ];
    const u2 = Math.min(1, Math.max(0, t2));
    for (let i2 = 1; i2 < stops.length; i2++) {
      const [x0, y0] = stops[i2 - 1];
      const [x1, y1] = stops[i2];
      if (u2 <= x1) return y0 + (y1 - y0) * (u2 - x0) / (x1 - x0);
    }
    return 1;
  }
  function easeInOut(t2) {
    const u2 = Math.min(1, Math.max(0, t2));
    return u2 < 0.5 ? 2 * u2 * u2 : 1 - (-2 * u2 + 2) ** 2 / 2;
  }
  function drawHud() {
    const metrics = boardMetrics();
    if (metrics.axis === "vertical" && metrics.top && metrics.bottom) {
      drawCornerHud(metrics.top, metrics.bottom);
      return;
    }
    if (metrics.sideBar) drawSideStats(metrics.sideBar);
  }
  function drawCornerHud(top, bottom) {
    const copy = text();
    const round = getRoundFor(run);
    const btnH = Math.min(36, Math.max(28, top.h - 8));
    const y2 = top.y + Math.max(0, (top.h - btnH) / 2);
    const gap = 6;
    const closeW = Math.min(72, Math.max(56, top.w * 0.18));
    const restartW = Math.min(64, Math.max(44, top.w * 0.14));
    button(top.x, y2, closeW, btnH, copy.common.close, leaveBoard, "#4c4635");
    button(top.x + closeW + gap, y2, restartW, btnH, copy.settings.restart, retryRound, "#9c3b32");
    const badgeW = Math.min(156, Math.max(108, top.w * 0.42));
    const badgeX = top.x + top.w - badgeW;
    const backgroundX = top.x + closeW + gap + restartW + gap;
    drawBackgroundButton(backgroundX, y2, Math.min(64, badgeX - gap - backgroundX), btnH);
    const badgeY = top.y + Math.max(0, (top.h - 48) / 2) + 20;
    drawRoundBadge(badgeX, badgeY, badgeW, round);
    const pad = 8;
    const colW = Math.min(140, (bottom.w - pad * 2 - 12) / 2);
    const leftX = bottom.x + pad;
    const rightX = bottom.x + bottom.w - pad - colW;
    const statY = bottom.y + 2;
    const leftH = drawPointTime(leftX, statY, colW);
    const rightH = drawCoinMoves(rightX, statY, colW);
    const step = game.tutorialStep;
    if (step === 1) noteTutorialFocus({ x: badgeX, y: badgeY, w: badgeW, h: 48 }, () => drawRoundBadge(badgeX, badgeY, badgeW, round));
    if (step === 5) noteTutorialFocus({ x: leftX, y: statY, w: colW, h: leftH }, () => drawPointTime(leftX, statY, colW));
    if (step === 6 || step === 7) noteTutorialFocus({ x: rightX, y: statY, w: colW, h: rightH }, () => drawCoinMoves(rightX, statY, colW));
  }
  function drawSideStats(box) {
    const copy = text();
    const round = getRoundFor(run);
    const btnH = 34;
    const gap = 8;
    button(box.x, box.y, box.w, btnH, copy.common.close, leaveBoard, "#4c4635");
    button(box.x, box.y + btnH + gap, box.w / 2 - gap / 2, btnH, copy.settings.restart, retryRound, "#9c3b32");
    drawBackgroundButton(box.x + box.w / 2 + gap / 2, box.y + btnH + gap, box.w / 2 - gap / 2, btnH);
    let y2 = box.y + btnH * 2 + gap + 10;
    const badgeW = Math.min(box.w, 140);
    const badgeY = y2;
    drawRoundBadge(box.x, badgeY, badgeW, round);
    y2 += 56;
    const colW = Math.min(140, box.w);
    const pointY = y2;
    const pointH = drawPointTime(box.x, pointY, colW);
    const coinY = pointY + pointH + 6;
    const coinH = drawCoinMoves(box.x, coinY, colW);
    const step = game.tutorialStep;
    if (step === 1) noteTutorialFocus({ x: box.x, y: badgeY, w: badgeW, h: 48 }, () => drawRoundBadge(box.x, badgeY, badgeW, round));
    if (step === 5) noteTutorialFocus({ x: box.x, y: pointY, w: colW, h: pointH }, () => drawPointTime(box.x, pointY, colW));
    if (step === 6 || step === 7) noteTutorialFocus({ x: box.x, y: coinY, w: colW, h: coinH }, () => drawCoinMoves(box.x, coinY, colW));
  }
  function drawPointTime(x, y2, w) {
    const copy = text();
    const round = getRoundFor(run);
    const timeValue = game.time * round.timerPoints;
    const shownTime = Math.floor(timeValue);
    let cursor = y2;
    cursor += drawStat(x, cursor, w, copy.common.points, String(game.points), "bam", "points") + 6;
    cursor += drawStat(x, cursor, w, game.pause ? copy.common.paused : copy.common.penalty, String(shownTime), "black", "time", {
      bar: timeValue - shownTime,
      glow: game.pause ? "paused" : void 0
    });
    return cursor - y2;
  }
  function drawCoinMoves(x, y2, w) {
    const copy = text();
    const urgency = moveUrgency();
    const moveHue = urgency === "urgent" ? "crack" : urgency === "normal" ? "dot" : "bone";
    let cursor = y2;
    cursor += drawStat(x, cursor, w, copy.common.coins, String(game.coins), "crack", "coins") + 6;
    cursor += drawStat(x, cursor, w, copy.common.moves, String(countMoves()), moveHue, `moves-${moveHue}`, {
      glow: urgency === "normal" ? void 0 : urgency
    });
    return cursor - y2;
  }
  function drawRoundBadge(x, y2, w, round) {
    const titleH = 22;
    const valueH = 26;
    const h = titleH + valueH;
    const dot = getHueColor("dot");
    ctx.save();
    roundRect(ctx, x, y2, w, h, 8);
    ctx.clip();
    ctx.fillStyle = dot("30");
    ctx.fillRect(x, y2, w, titleH);
    ctx.fillStyle = dot("90");
    ctx.fillRect(x, y2 + titleH, w, valueH);
    ctx.fillStyle = dot("90");
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `14px ${FONT}`;
    ctx.fillText(roundTitle(run.round), x + w / 2, y2 + titleH / 2, w - 8);
    ctx.fillStyle = dot("30");
    ctx.font = `bold 18px ${FONT}`;
    ctx.fillText(String(round.pointObjective), x + w / 2, y2 + titleH + valueH / 2, w - 12);
    ctx.restore();
    ctx.strokeStyle = dot("30");
    ctx.lineWidth = 2;
    roundRect(ctx, x + 1, y2 + 1, w - 2, h - 2, 7);
    ctx.stroke();
  }
  function drawStat(x, y2, w, label, value, hue, key, extra) {
    const labelH = 18;
    const pillH = 28;
    const h = labelH + 4 + pillH;
    const started = statClock(key, value);
    const elapsed = performance.now() - started;
    const pop = easeInOut(Math.min(1, elapsed / STAT_ANIM));
    if ((extra == null ? void 0 : extra.glow) === "paused") drawUrgencyGlow(x + w / 2, y2 + h / 2, "paused");
    if ((extra == null ? void 0 : extra.glow) && extra.glow !== "paused") drawUrgencyGlow(x + w, y2 + h, extra.glow);
    ctx.save();
    ctx.globalAlpha = 0.8 + 0.2 * pop;
    ctx.translate(x + w / 2, y2 + h / 2 - 5 * (1 - pop));
    ctx.scale(1.1 - 0.1 * pop, 1.1 - 0.1 * pop);
    ctx.translate(-w / 2, -50 / 2);
    const shade = getHueColor(hue);
    ctx.save();
    ctx.globalAlpha = 1;
    ctx.fillStyle = shade("90");
    roundRect(ctx, 0, 0, w, labelH, 6);
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = shade("30");
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `14px ${FONT}`;
    ctx.fillText(label, w / 2, labelH / 2, w - 8);
    drawPill(0, labelH + 4, w, pillH, hue, value, started, extra == null ? void 0 : extra.bar);
    ctx.restore();
    return h;
  }
  function drawPill(x, y2, w, h, hue, value, started, bar) {
    const shade = getHueColor(hue);
    ctx.save();
    roundRect(ctx, x, y2, w, h, 8);
    ctx.clip();
    const gradient = ctx.createLinearGradient(x, y2, x, y2 + h);
    gradient.addColorStop(0, alpha(shade("50"), 0.8));
    gradient.addColorStop(1, alpha(shade("40"), 0.9));
    ctx.fillStyle = gradient;
    ctx.fillRect(x, y2, w, h);
    if (bar && bar > 0) {
      ctx.fillStyle = "#f3a04e";
      ctx.fillRect(x, y2, w * Math.min(1, bar), h);
    }
    ctx.restore();
    ctx.strokeStyle = shade("30");
    ctx.lineWidth = 1;
    roundRect(ctx, x + 0.5, y2 + 0.5, w - 1, h - 1, 8);
    ctx.stroke();
    ctx.strokeStyle = alpha(shade("30"), 0.18);
    ctx.lineWidth = 3;
    roundRect(ctx, x - 1.5, y2 - 1.5, w + 3, h + 3, 10);
    ctx.stroke();
    drawFallingValue(value, x + w / 2, y2 + h / 2, w - 12, started);
  }
  function drawFallingValue(value, x, y2, maxW, started) {
    ctx.save();
    ctx.fillStyle = "#fffaf3";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.font = "bold 18px " + FONT;
    const width = ctx.measureText(value).width;
    const scale = width > maxW ? maxW / width : 1;
    ctx.translate(x, y2);
    ctx.scale(scale, scale);
    let cursor = -width / 2;
    const chars = [...value];
    const now = performance.now();
    chars.forEach((char, index) => {
      const charW = ctx.measureText(char).width;
      const local = (now - started - index * 100) / STAT_ANIM;
      let offsetY = 0;
      let charScale = 1;
      let alpha2 = 1;
      if (local >= 0 && local < 1) {
        const eased = bounceEase(local);
        offsetY = -10 * (1 - eased);
        charScale = 1.5 - 0.5 * eased;
        alpha2 = 0.8 + 0.2 * eased;
      }
      ctx.save();
      ctx.globalAlpha *= alpha2;
      ctx.translate(cursor + charW / 2, offsetY);
      ctx.scale(charScale, charScale);
      ctx.fillText(char, -charW / 2, 0);
      ctx.restore();
      cursor += charW;
    });
    ctx.restore();
  }
  function drawUrgencyGlow(x, y2, kind) {
    const wave = Math.sin(Math.PI * (performance.now() % 1500) / 1500);
    const radius = 110 * (0.9 + 0.1 * wave);
    const strength = kind === "urgent" ? 0.3 : kind === "mild" ? 0.1 : 0.2;
    const color2 = kind === "urgent" ? getHueColor("crack")("60") : kind === "paused" ? getHueColor("black")("60") : getHueColor("bone")("60");
    const gradient = ctx.createRadialGradient(x, y2, 0, x, y2, radius);
    gradient.addColorStop(0, alpha(color2, strength * (1 - wave)));
    gradient.addColorStop(1, alpha(color2, 0));
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y2, radius, 0, Math.PI * 2);
    ctx.fill();
  }
  function countMoves() {
    return getAvailablePairs(tiles, game).length;
  }
  function boardMetrics() {
    if (boardCache) return boardCache;
    const mapW = mapGetWidth();
    const mapH = mapGetHeight();
    const depth = Math.max(0, mapGetLevels() - 1);
    const zUnit = TILE_RATIO / 10;
    const unitsW = (mapW + 1) / 2 + depth * zUnit;
    const unitsH = (mapH + 1) / 2 * TILE_RATIO + depth * zUnit;
    const area = frameBox();
    const pack = (maxW, maxH) => {
      const tileW2 = Math.max(1, Math.min(maxW / unitsW, maxH / unitsH));
      return { tileW: tileW2, spanW: unitsW * tileW2, spanH: unitsH * tileW2 };
    };
    const vertical = pack(area.w, Math.max(1, area.h - TOP_CHROME - BOTTOM_CHROME));
    const horizontal = pack(Math.max(1, area.w - SIDE_CHROME), area.h);
    const axis = vertical.tileW >= horizontal.tileW ? "vertical" : "horizontal";
    const packed = axis === "vertical" ? vertical : horizontal;
    const tileW = packed.tileW * 1.15;
    const spanW = unitsW * tileW;
    const spanH = unitsH * tileW;
    const tileH = tileW * TILE_RATIO;
    const side = tileH / 10;
    const pad = depth * side;
    if (axis === "vertical") {
      const middleH = area.h - TOP_CHROME - BOTTOM_CHROME;
      const visualLeft2 = area.x + (area.w - spanW) / 2;
      const visualTop2 = area.y + TOP_CHROME + (middleH - spanH) / 2;
      boardCache = {
        tileW,
        tileH,
        side,
        originX: visualLeft2 + pad,
        originY: visualTop2 + pad,
        axis,
        top: { x: area.x, y: area.y, w: area.w, h: TOP_CHROME },
        bottom: { x: area.x, y: area.y + area.h - BOTTOM_CHROME, w: area.w, h: BOTTOM_CHROME }
      };
      return boardCache;
    }
    const boardW = Math.max(1, area.w - SIDE_CHROME);
    const visualLeft = area.x + (boardW - spanW) / 2;
    const visualTop = area.y + (area.h - spanH) / 2;
    boardCache = {
      tileW,
      tileH,
      side,
      originX: visualLeft + pad,
      originY: visualTop + pad,
      axis,
      sideBar: { x: area.x + area.w - SIDE_CHROME, y: area.y, w: SIDE_CHROME, h: area.h }
    };
    return boardCache;
  }
  const effectStarts = /* @__PURE__ */ new Map();
  const windSpawned = /* @__PURE__ */ new Set();
  const specks = [];
  let shakeX = 0;
  let shakeY = 0;
  let shakeUntil = 0;
  let comboShake = 0;
  let speckClock = 0;
  function effectAge(id) {
    const now = performance.now();
    let start = effectStarts.get(id);
    if (start === void 0) {
      start = now;
      effectStarts.set(id, start);
    }
    return now - start;
  }
  function updateShake() {
    const now = performance.now();
    if (now < shakeUntil) {
      const mag = Math.min(7, comboShake);
      shakeX = Math.sin(now / 30) * mag;
      shakeY = Math.cos(now / 25) * mag;
    } else {
      shakeX = 0;
      shakeY = 0;
    }
  }
  function chooseTile(tileId) {
    var _a, _b, _c, _d;
    const dragon = (_a = game.dragonRun) == null ? void 0 : _a.combo;
    const phoenix = (_b = game.phoenixRun) == null ? void 0 : _b.combo;
    selectTile({ tileDb: tiles, game, tileId });
    playRunCombo(dragon, (_c = game.dragonRun) == null ? void 0 : _c.combo, "dragon", "grunt", "end_dragon");
    playRunCombo(phoenix, (_d = game.phoenixRun) == null ? void 0 : _d.combo, "phoenix", "screech", "end_phoenix");
  }
  function playRunCombo(prev, combo, start, hit, end) {
    if (combo) play("thunder");
    if (prev === void 0 && combo !== void 0) play(start);
    else if (prev && combo === void 0) play(end);
    else if (combo && prev && combo > prev) {
      comboShake = combo;
      shakeUntil = performance.now() + 200;
      play(hit);
    }
  }
  function watchBoardEffects() {
    createEffect((prevPairs) => {
      const pairs = getAvailablePairs(tiles, game).length;
      const alive = tiles.filterBy({ deleted: false }).length;
      if (alive > 6) {
        if (prevPairs > 1 && pairs === 1) play("alarm3");
        else if (prevPairs > 2 && pairs === 2) play("alarm2");
        else if (prevPairs > 3 && pairs === 3) play("alarm1");
      }
      return pairs;
    }, getAvailablePairs(tiles, game).length);
  }
  function place(tile, metrics) {
    return {
      x: metrics.originX + tile.x * metrics.tileW / 2 - tile.z * metrics.side + shakeX,
      y: metrics.originY + tile.y * metrics.tileH / 2 - tile.z * metrics.side + shakeY,
      w: metrics.tileW,
      h: metrics.tileH,
      z: tile.z * 100 + tile.x * 2 + tile.y * 3
    };
  }
  function deletionPose(age) {
    const t2 = Math.min(1, age / DELETED_DURATION);
    if (t2 < 0.2) {
      const u22 = t2 / 0.2;
      return { scaleX: 1 + 0.05 * u22, scaleY: 1 - 0.1 * u22, alpha: 1 - 0.1 * u22, lift: 0 };
    }
    if (t2 < 0.5) {
      const u22 = (t2 - 0.2) / 0.3;
      return {
        scaleX: 1.05 - 0.15 * u22,
        scaleY: 0.9 + 0.15 * u22,
        alpha: 0.9 - 0.4 * u22,
        lift: 0
      };
    }
    const u2 = (t2 - 0.5) / 0.5;
    return {
      scaleX: 0.9 - 0.6 * u2,
      scaleY: 1.05 - 0.05 * u2,
      alpha: 0.5 * (1 - u2),
      lift: 10 * u2
    };
  }
  function spawnWind(direction) {
    for (let i2 = 0; i2 < 48; i2++) {
      const z = Math.random();
      let vx = (Math.random() - 0.5) * 40;
      let vy = 40 + Math.random() * 70;
      if (direction === "n") vy = -(90 + Math.random() * 110);
      if (direction === "s") vy = 90 + Math.random() * 110;
      if (direction === "e") {
        vx = 90 + Math.random() * 110;
        vy = (Math.random() - 0.5) * 40;
      }
      if (direction === "w") {
        vx = -(90 + Math.random() * 110);
        vy = (Math.random() - 0.5) * 40;
      }
      specks.push({
        x: Math.random() * viewW,
        y: Math.random() * viewH,
        vx,
        vy,
        life: 0,
        max: 1e3 + (1 - z) * 1e3,
        size: 4 + z * 8,
        alpha: 0.25 + z * 0.55
      });
    }
    if (specks.length > 80) specks.splice(0, specks.length - 80);
  }
  function drawSpecks() {
    const now = performance.now();
    const dt = speckClock ? Math.min(0.05, (now - speckClock) / 1e3) : 0.016;
    speckClock = now;
    ctx.save();
    for (let i2 = specks.length - 1; i2 >= 0; i2--) {
      const speck = specks[i2];
      speck.life += dt * 1e3;
      speck.x += speck.vx * dt;
      speck.y += speck.vy * dt;
      if (speck.life >= speck.max) {
        specks.splice(i2, 1);
        continue;
      }
      ctx.globalAlpha = speck.alpha * (1 - speck.life / speck.max);
      ctx.fillStyle = "#f7f1e4";
      ctx.beginPath();
      ctx.arc(speck.x, speck.y, speck.size / 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  function paintFrame(file, frame2, frames, dx, dy, size) {
    const image = images.get(file);
    if (!image || image.width <= 0 || image.height <= 0 || size <= 0) return;
    const index = Math.max(0, Math.min(frames - 1, frame2));
    const sw = image.width / frames;
    ctx.drawImage(
      image,
      index * sw,
      0,
      sw,
      image.height,
      dx,
      dy,
      size,
      size
    );
  }
  function pruneEffects() {
    var _a;
    for (const id of effectStarts.keys()) {
      const name = (_a = animations[id]) == null ? void 0 : _a.name;
      if (name !== "deleted" && name !== "shake") effectStarts.delete(id);
    }
  }
  function drawPop(tile, box, board = { tileDb: tiles, game }) {
    const age = effectAge(tile.id);
    if (age > FLOATING_NUMBER_DURATION) return;
    if (isWind(tile.cardId) && !windSpawned.has(tile.id)) {
      windSpawned.add(tile.id);
      spawnWind(String(getCard(tile.cardId).rank));
    }
    const pose = deletionPose(age);
    ctx.save();
    ctx.translate(box.x + box.w / 2, box.y + box.h / 2 - pose.lift);
    ctx.scale(pose.scaleX, pose.scaleY);
    ctx.translate(-(box.x + box.w / 2), -(box.y + box.h / 2));
    const material = getMaterial({ tile, tileDb: board.tileDb, game: board.game });
    drawTile(tile, box, { free: true, material, shadowed: false, fade: pose.alpha, tileDb: board.tileDb });
    ctx.restore();
    if (age < FLOATING_NUMBER_DURATION / 2) {
      const frames = 64;
      const frame2 = Math.min(frames - 1, Math.floor(age / (FLOATING_NUMBER_DURATION / 2) * frames));
      ctx.save();
      ctx.globalAlpha = age < 200 ? 0.28 + age / 200 * 0.45 : 0.72;
      paintFrame("sprites/smoke.webp", frame2, frames, box.x - box.w / 2, box.y, box.w * 2);
      ctx.restore();
    }
    const rise = age / FLOATING_NUMBER_DURATION * box.h * 1.6;
    const fade = 1 - age / FLOATING_NUMBER_DURATION;
    const cx = box.x + box.w / 2;
    let scoreY = box.y + box.h / 2 - rise;
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `bold ${Math.max(14, box.h * 0.28)}px ${FONT}`;
    if (tile.points) {
      drawScorePill(`+${tile.points}`, cx, scoreY, "#3b9a36");
      scoreY -= box.h * 0.42;
    }
    if (tile.coins) drawScorePill(`+${tile.coins}`, cx, scoreY, "#d94b44");
    ctx.restore();
  }
  function drawScorePill(label, x, y2, fill2) {
    const width = ctx.measureText(label).width + 16;
    const height = 22;
    ctx.fillStyle = fill2;
    roundRect(ctx, x - width / 2, y2 - height / 2, width, height, 11);
    ctx.fill();
    ctx.fillStyle = "#fffaf3";
    ctx.fillText(label, x, y2);
  }
  function drawComboBanner() {
    const dragon = game.dragonRun;
    const phoenix = game.phoenixRun;
    if (!dragon && !phoenix) return;
    const top = Math.max(12, safeTop) + 50;
    if (dragon) {
      const hue = hueFromColor(dragon.color);
      drawRunWash(getHueColor(hue)("60"), Math.min(0.9, 0.2 + dragon.combo * 0.1));
      drawMuzzles(top, hue);
      drawRunLabel(text().common.dragonRun, dragon.combo, getHueColor(hue)("40"), top);
    }
    if (phoenix) {
      if (!dragon) drawRunWash(getHueColor("bone")("60"), Math.min(0.9, 0.2 + phoenix.combo * 0.1));
      const y2 = dragon ? top + 46 : top;
      if (phoenix.number) {
        ctx.save();
        ctx.globalAlpha = 0.45;
        ctx.fillStyle = getHueColor("bone")("40");
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `64px ${FONT}`;
        ctx.fillText(String(phoenix.number), viewW / 2, y2 - 36);
        ctx.restore();
      }
      drawRunLabel(text().common.phoenixRun, phoenix.combo, getHueColor("bone")("40"), y2);
    }
  }
  function drawRunWash(color2, alpha2) {
    const gradient = ctx.createLinearGradient(0, 0, 0, viewH * 0.5);
    gradient.addColorStop(0, withAlpha(color2, alpha2));
    gradient.addColorStop(1, withAlpha(color2, 0));
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, viewW, viewH * 0.5);
  }
  function drawMuzzles(y2, hue) {
    const size = Math.min(120, viewW * 0.24);
    const frame2 = Math.floor(performance.now() / 50) % 16;
    ctx.save();
    if (hue === "black") ctx.globalAlpha = 0.35;
    paintFrame("sprites/muzzle.webp", frame2, 16, viewW * 0.08, y2 - size * 0.35, size);
    ctx.translate(viewW * 0.92, y2 - size * 0.35);
    ctx.scale(-1, 1);
    paintFrame("sprites/muzzle.webp", frame2, 16, 0, 0, size);
    ctx.restore();
  }
  function drawRunLabel(label, combo, color2, y2) {
    const pulse = 0.98 + Math.sin(performance.now() / 160) * 0.02;
    const textLabel = `${label} x${combo}`;
    ctx.save();
    ctx.translate(viewW / 2, y2);
    ctx.scale(pulse, pulse);
    ctx.font = `bold 22px ${FONT}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const width = ctx.measureText(textLabel).width + 28;
    ctx.fillStyle = withAlpha(color2, 0.85);
    roundRect(ctx, -width / 2, -16, width, 32, 12);
    ctx.fill();
    ctx.fillStyle = "#fffaf3";
    ctx.fillText(textLabel, 0, 0);
    ctx.restore();
  }
  function withAlpha(hex, alpha2) {
    const value = Math.round(Math.min(1, Math.max(0, alpha2)) * 255).toString(16).padStart(2, "0");
    return hex.length === 7 ? `${hex}${value}` : hex;
  }
  function drawBoard() {
    pruneEffects();
    setShadowMemo(true);
    try {
      drawBoardTiles();
    } finally {
      setShadowMemo(false);
    }
  }
  function drawBoardTiles() {
    var _a;
    const metrics = boardMetrics();
    const shadows2 = getActiveShadows(tiles);
    const alive = tiles.filterBy({ deleted: false }).map((tile) => ({ tile, box: place(tile, metrics), fading: false }));
    const fading = tiles.filterBy({ deleted: true }).filter((tile) => {
      var _a2;
      return ((_a2 = animations[tile.id]) == null ? void 0 : _a2.name) === "deleted";
    }).map((tile) => ({ tile, box: place(tile, metrics), fading: true }));
    const shown = [...alive, ...fading].sort((a2, b) => a2.box.z - b.box.z);
    for (const item of shown) {
      if (item.fading) {
        drawPop(item.tile, item.box);
        continue;
      }
      const shake = ((_a = animations[item.tile.id]) == null ? void 0 : _a.name) === "shake";
      const box = shake ? { ...item.box, x: item.box.x + Math.sin(effectAge(item.tile.id) / 25) * 5 } : item.box;
      const free = isFree(tiles, item.tile, game);
      const material = getMaterial({ tile: item.tile, tileDb: tiles, game });
      const suit = getCard(item.tile.cardId).suit;
      drawTile(item.tile, box, {
        free,
        material,
        shadowed: shadows2.has(suit)
      });
      if (free && !game.endCondition && !boardTutorialLines().length) {
        const depth = box.h / 10;
        hits.push({
          x: box.x,
          y: box.y,
          w: box.w + depth,
          h: box.h + depth,
          onTap: () => {
            if (!isFree(tiles, item.tile, game)) return;
            play("click");
            chooseTile(item.tile.id);
          }
        });
      }
    }
    drawSpecks();
  }
  function faceFile(tile, free, tileDb = tiles) {
    if (isElement(tile.cardId)) return `tiles/${tile.cardId}${free ? 1 : 2}.webp`;
    if (isTaijitu(tile.cardId)) {
      return `tiles/${tile.cardId}${isTaijituActive(tile, tileDb) ? 2 : 1}.webp`;
    }
    return `tiles/${tile.cardId}.webp`;
  }
  function traceTileSide(x, y2, w, h, radius, depth) {
    ctx.beginPath();
    ctx.moveTo(x, y2 + radius);
    ctx.lineTo(x, y2 + h - radius);
    ctx.quadraticCurveTo(x, y2 + h, x + depth, y2 + h + depth);
    ctx.lineTo(x + w - radius + depth, y2 + h + depth);
    ctx.arc(x + w - radius + depth, y2 + h - radius + depth, radius, Math.PI / 2, 0, true);
    ctx.lineTo(x + w + depth, y2 + depth + radius);
    ctx.quadraticCurveTo(x + w + depth, y2 + depth, x + w, y2);
    ctx.lineTo(x + radius, y2);
    ctx.arc(x + radius, y2 + radius, radius, -Math.PI / 2, Math.PI, true);
    ctx.closePath();
  }
  function traceBottomSide(x, y2, w, h, radius, depth) {
    ctx.beginPath();
    ctx.moveTo(x, y2 + h - radius);
    ctx.quadraticCurveTo(x, y2 + h, x + depth, y2 + h + depth);
    ctx.lineTo(x + w - radius + depth, y2 + h + depth);
    ctx.arc(x + w - radius + depth, y2 + h - radius + depth, radius, Math.PI / 2, 0, true);
    ctx.lineTo(x + w, y2 + h - radius);
    ctx.arc(x + w - radius, y2 + h - radius, radius, 0, Math.PI / 2);
    ctx.lineTo(x + radius, y2 + h);
    ctx.arc(x + radius, y2 + h - radius, radius, Math.PI / 2, Math.PI);
    ctx.closePath();
  }
  const tileBlocks = /* @__PURE__ */ new Map();
  let tileBlockFailed = false;
  function paintTileBlock(w, h, material) {
    const dw = Math.max(1, Math.round(w));
    const dh = Math.max(1, Math.round(h));
    const depth = dh / 10;
    const radius = Math.max(2, Math.min(dw / 10, dh / 2));
    const key = `${material}:${dw}x${dh}@${dpr}`;
    const cached = tileBlocks.get(key);
    if (cached) return cached;
    if (tileBlockFailed) return null;
    if (tileBlocks.size > 24) tileBlocks.clear();
    const pad = 2;
    const sheet2 = wx.createCanvas();
    if (sheet2 === canvas) {
      tileBlockFailed = true;
      return null;
    }
    sheet2.width = Math.max(1, Math.ceil((dw + depth + pad) * dpr));
    sheet2.height = Math.max(1, Math.ceil((dh + depth + pad) * dpr));
    const saved = ctx;
    try {
      ctx = sheet2.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawTileBlock(0, 0, dw, dh, material, 1);
    } finally {
      ctx = saved;
    }
    const block = { canvas: sheet2, depth, radius };
    tileBlocks.set(key, block);
    return block;
  }
  function drawTileBlock(x, y2, w, h, material, fade = 1) {
    const depth = h / 10;
    const radius = Math.max(2, Math.min(w / 10, h / 2));
    const hue = hueFromMaterial(material);
    const shade = getHueColor(hue);
    const shiny = isShiny(material);
    ctx.save();
    const side = ctx.createLinearGradient(x, y2, x + w + depth, y2 + h + depth);
    side.addColorStop(0, shade(shiny ? "10" : "50"));
    side.addColorStop(0.5, shade(shiny ? "10" : "50"));
    side.addColorStop(0.52, shade(shiny ? "20" : "60"));
    side.addColorStop(1, shade(shiny ? "30" : "70"));
    ctx.globalAlpha = Math.min(1, opacity(material) * 1.7) * fade;
    ctx.fillStyle = side;
    traceTileSide(x, y2, w, h, radius, depth);
    ctx.fill();
    const bottom = ctx.createLinearGradient(x, y2 + h, x, y2 + h + depth);
    bottom.addColorStop(0, shade(shiny ? "20" : "50"));
    bottom.addColorStop(1, shade(shiny ? "10" : "30"));
    ctx.fillStyle = bottom;
    traceBottomSide(x, y2, w, h, radius, depth);
    ctx.fill();
    const face = ctx.createLinearGradient(x, y2 + h, x + w, y2);
    face.addColorStop(0, shade(shiny ? "20" : "80"));
    face.addColorStop(0.5, shade(shiny ? "30" : "90"));
    face.addColorStop(1, shade(shiny ? "30" : "90"));
    ctx.globalAlpha = opacity(material) * fade;
    ctx.fillStyle = face;
    roundRect(ctx, x, y2, w, h, radius);
    ctx.fill();
    ctx.globalAlpha = fade;
    ctx.strokeStyle = shade(shiny ? "60" : material === "bone" ? "90" : "80");
    ctx.lineWidth = 1;
    roundRect(ctx, x + 0.5, y2 + 0.5, w - 1, h - 1, radius);
    ctx.stroke();
    ctx.restore();
    return { depth, radius };
  }
  function drawTile(tile, box, options) {
    var _a;
    const fade = (_a = options.fade) != null ? _a : 1;
    const locked = !options.free && !tile.selected && !tile.deleted;
    const block = paintTileBlock(box.w, box.h, options.material);
    let radius;
    if (!block) {
      radius = drawTileBlock(box.x, box.y, box.w, box.h, options.material, fade).radius;
    } else {
      radius = block.radius;
      ctx.save();
      ctx.globalAlpha *= fade;
      ctx.drawImage(
        block.canvas,
        box.x,
        box.y,
        Math.round(box.w) + block.depth + 2,
        Math.round(box.h) + block.depth + 2
      );
      ctx.restore();
    }
    const image = images.get(faceFile(tile, options.free, options.tileDb));
    if ((image == null ? void 0 : image.width) && !options.shadowed) {
      const padX = Math.max(1, box.w * 0.05);
      const padY = padX * TILE_RATIO;
      ctx.save();
      ctx.globalAlpha = fade;
      roundRect(ctx, box.x, box.y, box.w, box.h, radius);
      ctx.clip();
      paintImage(image, box.x + padX, box.y + padY, box.w - padX * 2, box.h - padY * 2);
      ctx.restore();
    }
    if (options.shadowed || locked) {
      ctx.save();
      ctx.globalAlpha = fade;
      ctx.fillStyle = options.shadowed ? "#111" : "rgba(80,80,80,0.38)";
      traceTileSide(box.x, box.y, box.w, box.h, radius, box.h / 10);
      ctx.fill();
      ctx.restore();
    }
    if (tile.selected) {
      ctx.fillStyle = "rgba(153,102,51,0.45)";
      roundRect(ctx, box.x, box.y, box.w, box.h, radius);
      ctx.fill();
      ctx.strokeStyle = "#996633";
      ctx.lineWidth = 3;
      roundRect(ctx, box.x + 1.5, box.y + 1.5, box.w - 3, box.h - 3, radius);
      ctx.stroke();
    }
  }
  const WIN_TITLES = ["victory", "success", "champion", "awesome", "winner", "glorious", "wellPlayed"];
  const DEFEAT_TITLES = ["defeat", "gameOver", "oops", "failed", "crushed", "wasted"];
  let settlementId = "";
  let settlementAt = 0;
  let settlementTitle = "";
  let settlementFalls = [];
  function drawGameOver() {
    const copy = text();
    const round = getRoundFor(run);
    const penalty = getPenalty(game.time, round);
    const total = game.points - penalty;
    const win = game.endCondition === "empty-board" && total >= round.pointObjective;
    const id = `${run.runId}-${run.round}-${game.endCondition}-${run.retries}`;
    if (settlementId !== id) {
      settlementId = id;
      settlementAt = performance.now();
      const titles = win ? WIN_TITLES : DEFEAT_TITLES;
      const picked = titles[Math.floor(Math.random() * titles.length)];
      settlementTitle = win ? copy.gameOver.win[picked] : copy.gameOver.defeat[picked];
      settlementFalls = makeSettlementFalls();
      play(win ? "won" : "lost");
    }
    const achievement = total / round.pointObjective;
    const over = achievement > 1 ? Math.min(Math.floor((achievement - 1) * 2), 12) : 0;
    const cards = [];
    if (win) {
      const rows = [{ label: copy.gameOver.roundReward, value: `+ $${calculateIncome(run)}` }];
      if (game.coins) rows.push({ label: copy.gameOver.tileCoins, value: `+ $${game.coins}` });
      if (over) {
        rows.push({
          label: fill(copy.gameOver.overachiever, { percent: Math.round(achievement * 100) }),
          value: `+ $${over}`
        });
      }
      cards.push({ hue: "crack", rows });
    }
    cards.push({ hue: "bam", rows: [{ label: copy.common.points, value: `+${game.points}` }] });
    if (round.timerPoints) {
      cards.push({
        hue: "black",
        rows: [{ label: fill(copy.gameOver.timePenalty, { time: game.time }), value: `-${penalty}` }]
      });
    }
    cards.push({
      hue: "dot",
      rows: [
        { label: copy.gameOver.totalPoints, value: String(total) },
        { label: copy.common.objective, value: String(round.pointObjective) }
      ]
    });
    const fade = bounceEase(Math.min(1, (performance.now() - settlementAt) / 1e3));
    ctx.save();
    ctx.globalAlpha = Math.max(1e-3, fade);
    drawSettlementWash(win);
    drawSettlementFalls();
    hits.push({ x: 0, y: 0, w: viewW, h: viewH, onTap: () => {
    } });
    const area = frameBox();
    const columnW = Math.min(420, area.w);
    const columnX = area.x + (area.w - columnW) / 2;
    const title = `${roundTitle(run.round)}: ${settlementTitle}`;
    const subtitle = win ? "" : game.endCondition === "no-pairs" ? copy.gameOver.noPairs : copy.gameOver.notEnoughPoints;
    const cardHeights = cards.map((card) => detailCardHeight(card.rows.length));
    const contentH = 40 + (subtitle ? 36 : 0) + 20 + cardHeights.reduce((sum, height) => sum + height, 0) + Math.max(0, cards.length - 1) * 8 + 24 + 48;
    let y2 = area.y + Math.max(0, (area.h - contentH) / 2);
    drawRevealText(title, columnX, y2, columnW, 28, win ? "bam" : "crack", "40", settlementAt + 100, 400, -30);
    y2 += 40;
    if (subtitle) {
      drawRevealText(subtitle, columnX, y2, columnW, 20, "crack", "30", settlementAt + 400, 400, -30);
      y2 += 36;
    }
    y2 += 20;
    cards.forEach((card, index) => {
      const height = drawDetailCard(columnX, y2, columnW, card.hue, card.rows, settlementAt + 400 + index * 200);
      y2 += height + 8;
    });
    y2 += 16;
    const action = win ? nextStage() === "reward" ? copy.common.reward : nextStage() === "end" ? copy.common.celebrate : copy.common.goToShop : copy.gameOver.trySameRun;
    drawRevealButton(columnX, y2, columnW, action, win ? "bam" : "crack", settlementAt + 1e3, () => {
      if (win) goNext();
      else retryRound();
    });
    ctx.restore();
  }
  function makeSettlementFalls() {
    const rng = new a(`${run.runId}-${run.round}-fall`);
    const ids = getRunLevels(run.runId).filter((level) => level.level <= unlockedLevel(run.round)).flatMap((level) => level.tileItems.map((item) => item.cardId));
    return shuffle(ids, rng).slice(0, 10).map((cardId) => {
      const startX = rng.next() * viewW;
      return {
        cardId,
        startX,
        endX: startX + (rng.next() - 0.5) * 400,
        rotation: (rng.next() - 0.5) * 720,
        duration: 7 + rng.next() * 12,
        delay: rng.next() * 10
      };
    });
  }
  function drawSettlementWash(win) {
    const hue = getHueColor(win ? "bam" : "crack");
    const top = hue(win ? "80" : "60");
    const bottom = hue("90");
    const linear = ctx.createLinearGradient(0, 0, 0, viewH);
    linear.addColorStop(0, alpha(top, win ? 0.7 : 0.7));
    linear.addColorStop(1, alpha(bottom, 0.95));
    ctx.fillStyle = linear;
    ctx.fillRect(0, 0, viewW, viewH);
    const radius = Math.max(viewW, viewH) * 0.55;
    const radial = ctx.createRadialGradient(viewW / 2, viewH / 2, 0, viewW / 2, viewH / 2, radius);
    radial.addColorStop(0, alpha(top, 1));
    radial.addColorStop(0.9, alpha(bottom, 0));
    radial.addColorStop(1, alpha(bottom, 0));
    ctx.fillStyle = radial;
    ctx.fillRect(0, 0, viewW, viewH);
  }
  function drawSettlementFalls() {
    const now = performance.now() / 1e3;
    const width = Math.min(56, viewW * 0.14);
    for (const fall of settlementFalls) {
      const elapsed = (now + fall.delay) % fall.duration;
      const t2 = elapsed / fall.duration;
      const x = fall.startX + (fall.endX - fall.startX) * t2;
      const y2 = viewH * 1.1 * t2;
      ctx.save();
      ctx.globalAlpha *= t2 < 0.5 ? t2 / 0.5 * 0.7 : 0.7;
      ctx.translate(x + width / 2, y2 + width * TILE_RATIO / 2);
      ctx.rotate(fall.rotation * t2 * Math.PI / 180);
      drawLooseTile(fall.cardId, -width / 2, -(width * TILE_RATIO) / 2, width);
      ctx.restore();
    }
  }
  function revealMotion(start, duration, distance) {
    const t2 = (performance.now() - start) / duration;
    if (t2 <= 0) return { y: distance, scale: 0.8, alpha: 0 };
    const eased = bounceEase(Math.min(1, t2));
    return { y: distance * (1 - eased), scale: 0.8 + 0.2 * eased, alpha: eased };
  }
  function drawRevealText(label, x, y2, w, size, hue, shade, start, duration, distance) {
    const motion = revealMotion(start, duration, distance);
    ctx.save();
    ctx.globalAlpha *= motion.alpha;
    ctx.translate(x + w / 2, y2 + size / 2 + motion.y);
    ctx.scale(motion.scale, motion.scale);
    ctx.fillStyle = getHueColor(hue)(shade);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `${size}px ${FONT}`;
    ctx.fillText(label, 0, 0, w);
    ctx.restore();
  }
  function detailCardHeight(rows) {
    return 24 + rows * 26 + Math.max(0, rows - 1) * 8;
  }
  function drawDetailCard(x, y2, w, hue, rows, start) {
    const h = detailCardHeight(rows.length);
    const motion = revealMotion(start, 400, -30);
    const shade = getHueColor(hue);
    ctx.save();
    ctx.globalAlpha *= motion.alpha;
    ctx.translate(x + w / 2, y2 + h / 2 + motion.y);
    ctx.scale(motion.scale, motion.scale);
    ctx.translate(-(w / 2), -(h / 2));
    const gradient = ctx.createLinearGradient(0, 0, w, 0);
    gradient.addColorStop(0, alpha(shade("50"), 0.4));
    gradient.addColorStop(1, alpha(shade("50"), 0.2));
    ctx.fillStyle = gradient;
    roundRect(ctx, 0, 0, w, h, 8);
    ctx.fill();
    ctx.strokeStyle = alpha(shade("40"), 0.2);
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.font = `16px ${FONT}`;
    ctx.textBaseline = "middle";
    const valueX = Math.min(w * 0.72, Math.max(...rows.map((row) => ctx.measureText(row.label).width)) + 44);
    rows.forEach((row, index) => {
      const rowY = 12 + index * 34 + 13;
      ctx.textAlign = "left";
      ctx.fillStyle = shade("40");
      ctx.fillText(row.label, 12, rowY, Math.max(20, valueX - 20));
      ctx.fillStyle = shade("30");
      ctx.fillText(row.value, valueX, rowY, Math.max(20, w - valueX - 12));
    });
    ctx.restore();
    return h;
  }
  function drawRevealButton(x, y2, columnW, label, hue, start, onTap) {
    ctx.font = `18px ${FONT}`;
    const w = Math.min(columnW, Math.max(168, ctx.measureText(label).width + 48));
    const h = 48;
    const motion = revealMotion(start, 200, 24);
    const left = x + (columnW - w) / 2;
    const shade = getHueColor(hue);
    ctx.save();
    ctx.globalAlpha *= motion.alpha;
    ctx.translate(left + w / 2, y2 + h / 2 + motion.y);
    ctx.scale(motion.scale, motion.scale);
    ctx.translate(-(w / 2), -24);
    const gradient = ctx.createLinearGradient(0, 0, 0, h);
    gradient.addColorStop(0, alpha(shade("50"), 0.7));
    gradient.addColorStop(1, alpha(shade("40"), 0.9));
    ctx.fillStyle = gradient;
    roundRect(ctx, 0, 0, w, h, 16);
    ctx.fill();
    ctx.strokeStyle = shade("30");
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = shade("90");
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `18px ${FONT}`;
    ctx.fillText(label, w / 2, h / 2, w - 20);
    ctx.restore();
    if (motion.alpha > 0.4) {
      hits.push({ x: left, y: y2 + motion.y, w, h, onTap });
    }
  }
  function nextStage() {
    return stageAfterWin(run);
  }
  function goNext() {
    const round = getRoundFor(run);
    const penalty = getPenalty(game.time, round);
    const total = game.points - penalty;
    const achievement = total / round.pointObjective;
    const over = achievement > 1 ? Math.min(Math.floor((achievement - 1) * 2), 12) : 0;
    batch(() => {
      run.money += calculateIncome(run) + game.coins + over;
      run.totalPoints += total;
      run.stage = nextStage();
    });
    void syncStanding(standing());
    play("click");
  }
  function retryRound() {
    batch(() => {
      run.retries += 1;
      const key = roundPersistentKey(run);
      setMutable(game, initialGameState(run.runId));
      initializeTileState(key, deck.all, tiles);
    });
    play("click");
  }
  function currentRewards() {
    const key = `${run.runId}-${run.round}`;
    if (rewardKey === key) return rewardItems;
    const level = levelForReward(run.runId, run.round);
    rewardKey = key;
    if (!level) {
      rewardCatalog = [];
      rewardItems = [];
      return rewardItems;
    }
    const rng = new a(key);
    rewardCatalog = shuffle(T(level.tileItems, (item) => item.cardId), rng);
    rewardItems = rewardCatalog.slice(0, level.rewards);
    return rewardItems;
  }
  function rewardLabel(cardId) {
    const copy = text();
    const card = getCard(cardId);
    const suitName = copy.suit[card.suit];
    if (card.suit === "dragon" || card.suit === "rabbit" || card.suit === "element" || card.suit === "shadow") {
      const color2 = copy.color[card.rank];
      return fill(copy.cardName[card.suit], { color: color2 });
    }
    if (card.suit === "wind") {
      const direction = copy.windDirections[card.rank];
      return fill(copy.cardName.wind, { direction });
    }
    if (card.suit === "mutation" || card.suit === "gem") {
      const named = copy.cardName[card.id];
      if (typeof named === "string") return named;
    }
    return card.rank ? `${suitName} ${card.rank}` : suitName;
  }
  function ensureSandbox(suit) {
    const key = `${run.runId}-${run.round}`;
    if (sandboxKey === key) return;
    sandboxKey = key;
    sandboxStarted = performance.now();
    sandboxSuit = suit;
    play("reward");
    const spec = SANDBOXES[suit];
    if (!spec) {
      sandboxDb = null;
      sandboxGame = null;
      sandboxTarget = 0;
      return;
    }
    sandboxTarget = spec.points;
    sandboxGame = createMutable(initialGameState("sandbox"));
    sandboxDb = initTileDb(sandboxRecord(spec.tiles));
  }
  function sandboxTile(tile) {
    var _a;
    return {
      id: "",
      cardId: tile.cardId,
      x: tile.x,
      y: tile.y,
      z: tile.z,
      deleted: false,
      selected: false,
      material: (_a = tile.material) != null ? _a : "bone",
      points: 0,
      coins: 0
    };
  }
  function sandboxRecord(tilesToMake) {
    const made = {};
    for (const tile of tilesToMake) {
      const id = nanoid();
      made[id] = { ...sandboxTile(tile), id };
    }
    return made;
  }
  function resetSandbox() {
    const spec = SANDBOXES[sandboxSuit];
    if (!spec || !sandboxDb || !sandboxGame) return;
    sandboxDb.update(sandboxRecord(spec.tiles));
    setMutable(sandboxGame, initialGameState("sandbox"));
  }
  function playSandboxTile(tileId) {
    var _a, _b, _c, _d;
    if (!sandboxDb || !sandboxGame || sandboxGame.endCondition) return;
    const dragon = (_a = sandboxGame.dragonRun) == null ? void 0 : _a.combo;
    const phoenix = (_b = sandboxGame.phoenixRun) == null ? void 0 : _b.combo;
    play("click");
    selectTile({ tileDb: sandboxDb, game: sandboxGame, tileId });
    playRunCombo(dragon, (_c = sandboxGame.dragonRun) == null ? void 0 : _c.combo, "dragon", "grunt", "end_dragon");
    playRunCombo(phoenix, (_d = sandboxGame.phoenixRun) == null ? void 0 : _d.combo, "phoenix", "screech", "end_phoenix");
  }
  function drawReward() {
    const copy = text();
    const picked = currentRewards();
    const level = levelForReward(run.runId, run.round);
    const suit = picked[0] ? getCard(picked[0].cardId).suit : "wind";
    ensureSandbox(suit);
    drawRewardPaper();
    const area = frameBox();
    const motion = revealMotion(sandboxStarted, 400, -30);
    ctx.save();
    ctx.globalAlpha *= Math.max(1e-3, motion.alpha);
    ctx.translate(0, motion.y);
    const columnW = Math.min(520, area.w);
    const x = area.x + (area.w - columnW) / 2;
    let y2 = area.y + 4;
    const title = (level == null ? void 0 : level.rewards) === 1 ? `${copy.runReward.title} ${copy.runReward.subtitle}` : copy.runReward.title;
    ctx.fillStyle = getHueColor("dot")("40");
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `26px ${FONT}`;
    ctx.fillText(title, x + columnW / 2, y2 + 16, columnW);
    y2 += 36;
    ctx.fillStyle = getHueColor("dot")("50");
    ctx.font = `22px ${FONT}`;
    const heading = (level == null ? void 0 : level.rewards) === 1 && picked[0] ? rewardLabel(picked[0].cardId) : copy.suit[suit];
    ctx.fillText(heading, x + columnW / 2, y2 + 14, columnW);
    y2 += 36;
    y2 += drawRewardTiles(x, y2, columnW, rewardCatalog, new Set(picked.map((item) => item.cardId))) + 12;
    const explanation = suit in copy.tileDetails.explanation ? plain(copy.tileDetails.explanation[suit]) : "";
    ctx.fillStyle = getHueColor("dot")("30");
    wrapText(explanation, x, y2, columnW, 22, "16px", getHueColor("dot")("30"));
    const lines = Math.max(1, explanation.split("\n").length + Math.floor(explanation.length / 28));
    y2 += lines * 22 + 12;
    const sandboxBottom = area.y + area.h - 68;
    if (sandboxDb && sandboxGame && y2 < sandboxBottom - 40) {
      drawSandbox(x, y2, columnW, sandboxBottom - y2);
    }
    ctx.restore();
    const count = sandboxStarted ? Math.max(0, 3 - Math.floor((performance.now() - sandboxStarted) / 1e3)) : 3;
    const ready = count === 0 || !!(sandboxGame == null ? void 0 : sandboxGame.endCondition);
    if (ready) {
      drawRevealButton(x, area.y + area.h - 56, columnW, copy.common.goToShop, "dot", sandboxStarted + 200, () => {
        batch(() => {
          for (const item of picked) buyTile({ run, item, deck, reward: true });
          run.stage = "shop";
        });
        play("click");
      });
    } else {
      drawRewardTip(x, area.y + area.h - 48, columnW, copy.runReward.solvePuzzle, count);
    }
  }
  function drawRewardPaper() {
    const image = images.get("textures/2.webp");
    if (!(image == null ? void 0 : image.width)) {
      ctx.fillStyle = "#f4efe4";
      ctx.fillRect(0, 0, viewW, viewH);
    } else {
      for (let y2 = 0; y2 < viewH; y2 += image.height) {
        for (let x = 0; x < viewW; x += image.width) paintImage(image, x, y2, image.width, image.height);
      }
    }
    const wash = ctx.createLinearGradient(0, 0, 0, viewH);
    wash.addColorStop(0, alpha(getHueColor("dot")("60"), 0.1));
    wash.addColorStop(1, alpha(getHueColor("dot")("60"), 0.3));
    ctx.fillStyle = wash;
    ctx.fillRect(0, 0, viewW, viewH);
  }
  function drawRewardTiles(x, y2, w, items, selected) {
    if (!items.length) return 0;
    const gap = 8;
    const columns = Math.max(1, Math.min(items.length, Math.floor(w / 48)));
    const tileW = Math.min(44, (w - gap * (columns - 1)) / columns);
    const tileH = tileW * TILE_RATIO;
    const rows = Math.ceil(items.length / columns);
    items.forEach((item, index) => {
      const col = index % columns;
      const row = Math.floor(index / columns);
      const rowW = Math.min(columns, items.length - row * columns) * tileW + (Math.min(columns, items.length - row * columns) - 1) * gap;
      const left = x + (w - rowW) / 2;
      const wave = Math.sin((performance.now() / 1e3 + index) % 4 / 4 * Math.PI);
      const lifted = selected.has(item.cardId);
      ctx.save();
      ctx.globalAlpha *= lifted ? 1 : 0.4;
      ctx.translate(left + col * (tileW + gap) + tileW / 2, y2 + row * (tileH + gap) + tileH / 2 - (lifted ? 8 : 4) * wave);
      ctx.rotate((lifted ? 5 : 3) * wave * Math.PI / 180);
      drawLooseTile(item.cardId, -tileW / 2, -tileH / 2, tileW);
      ctx.restore();
    });
    return rows * tileH + (rows - 1) * gap;
  }
  function drawRewardTip(x, y2, w, label, count) {
    const jump2 = Math.sin(performance.now() / 1e3 * Math.PI * 2) * 5;
    const opacity2 = count >= 3 ? 0.6 : count === 2 ? 0.4 : 0.2;
    ctx.save();
    ctx.globalAlpha *= opacity2;
    ctx.fillStyle = getHueColor("dot")("30");
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `18px ${FONT}`;
    ctx.fillText(`↑ ${label}`, x + w / 2, y2 + jump2, w);
    ctx.restore();
  }
  function drawSandbox(x, y2, w, h) {
    if (!sandboxDb || !sandboxGame) return;
    const shade = getHueColor("dot");
    ctx.fillStyle = alpha(shade("30"), 0.1);
    roundRect(ctx, x, y2, w, h, 8);
    ctx.fill();
    const pad = 16;
    const header = 56;
    const innerW = w - pad * 2;
    const fitted = Math.min(innerW / (4 + TILE_RATIO / 10), Math.max(8, h - header - 8) / (TILE_RATIO * 2.1));
    const tileW = Math.max(8, Math.min(48, fitted));
    const tileH = tileW * TILE_RATIO;
    const side = tileH / 10;
    const spanW = tileW * 4 + side;
    const spanH = tileH * 2 + side;
    const originX = x + (w - spanW) / 2 + side;
    const originY = y2 + header + Math.max(0, (h - header - spanH) / 2) + side;
    drawStat(x + 12, y2 + 6, Math.min(120, w * 0.4), text().common.points, String(sandboxGame.points), "bam", "sandbox-points");
    if (sandboxSuit === "rabbit") {
      drawStat(x + w - Math.min(120, w * 0.4) - 12, y2 + 8, Math.min(120, w * 0.4), text().common.coins, String(sandboxGame.coins), "crack", "sandbox-coins");
    }
    const placeOf = (tile) => ({
      x: originX + tile.x * tileW / 2 - tile.z * side,
      y: originY + tile.y * tileH / 2 - tile.z * side,
      w: tileW,
      h: tileH,
      z: tile.z * 100 + tile.x * 2 + tile.y * 3
    });
    const alive = sandboxDb.filterBy({ deleted: false }).map((tile) => ({ tile, box: placeOf(tile), fading: false }));
    const fading = sandboxDb.filterBy({ deleted: true }).filter((tile) => {
      var _a;
      return ((_a = animations[tile.id]) == null ? void 0 : _a.name) === "deleted";
    }).map((tile) => ({ tile, box: placeOf(tile), fading: true }));
    const shown = [...alive, ...fading].sort((a2, b) => a2.box.z - b.box.z);
    const shadows2 = getActiveShadows(sandboxDb);
    for (const item of shown) {
      if (item.fading) {
        drawPop(item.tile, item.box, { tileDb: sandboxDb, game: sandboxGame });
        continue;
      }
      const free = isFree(sandboxDb, item.tile, sandboxGame);
      const material = getMaterial({ tile: item.tile, tileDb: sandboxDb, game: sandboxGame });
      drawTile(item.tile, item.box, {
        free,
        material,
        shadowed: shadows2.has(getCard(item.tile.cardId).suit),
        tileDb: sandboxDb
      });
      if (free && !sandboxGame.endCondition) {
        const depth = item.box.h / 10;
        const tileId = item.tile.id;
        hits.push({
          x: item.box.x,
          y: item.box.y,
          w: item.box.w + depth,
          h: item.box.h + depth,
          onTap: () => playSandboxTile(tileId)
        });
      }
    }
    const result = sandboxResult();
    if (!result) return;
    const win = result === "win";
    ctx.fillStyle = alpha(getHueColor(win ? "bam" : "crack")("40"), 0.8);
    roundRect(ctx, x, y2, w, h, 8);
    ctx.fill();
    hits.push({ x, y: y2, w, h, onTap: () => {
    } });
    ctx.fillStyle = getHueColor(win ? "bam" : "crack")("90");
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `22px ${FONT}`;
    ctx.fillText(sandboxResultText(result), x + w / 2, y2 + h / 2 - 28, w - 24);
    const label = text().runReward.playAgain;
    const bw = Math.min(180, w - 32);
    button(x + (w - bw) / 2, y2 + h / 2 + 8, bw, 40, label, () => resetSandbox(), win ? "#043a03" : "#3b0306");
  }
  function sandboxResult() {
    if (!sandboxGame) return "";
    if (!sandboxGame.endCondition) return "";
    if (sandboxGame.endCondition === "no-pairs") return "no-pairs";
    return sandboxGame.points === sandboxTarget ? "win" : "no-points";
  }
  function sandboxResultText(result) {
    var _a;
    const copy = text();
    if (result === "win") return copy.runReward.win;
    if (result === "no-pairs") return copy.runReward.noPairs;
    return fill(copy.runReward.noPoints, { points: (_a = sandboxGame == null ? void 0 : sandboxGame.points) != null ? _a : 0, objective: sandboxTarget });
  }
  function drawShop() {
    text();
    rememberShop();
    drawShopPaper();
    const area = frameBox();
    const nextLabel = `${roundTitle(run.round + 1)} ›`;
    ctx.font = `18px ${FONT}`;
    const buttonW = Math.min(156, Math.max(112, ctx.measureText(nextLabel).width + 28));
    drawBoneButton(area.x, area.y, buttonW, 40, nextLabel, continueRun);
    const buyTop = area.y + 52;
    const buyH = drawShopItems(area.x, buyTop, area.w);
    drawOwnedDeck(area.x, buyTop + buyH + 10, area.w, area.y + area.h - buyTop - buyH - 10);
    if (upgradeItem) drawUpgrade(upgradeItem);
    else drawShopTutorial();
  }
  function rememberShop() {
    const key = `${run.runId}-${run.round}`;
    if (shopShown !== key) {
      shopShown = key;
      shopAt = performance.now();
      deckScroll = 0;
    }
    const rowKey = `${key}-${run.reroll}`;
    if (shopRowKey !== rowKey) {
      shopRowKey = rowKey;
      shopRowAt = performance.now();
    }
  }
  function drawShopPaper() {
    ctx.fillStyle = getHueColor("bone")("10");
    ctx.fillRect(0, 0, viewW, viewH);
    const image = images.get("textures/2.webp");
    if (!(image == null ? void 0 : image.width)) return;
    ctx.save();
    ctx.globalCompositeOperation = "hard-light";
    for (let y2 = 0; y2 < viewH; y2 += image.height) {
      for (let x = 0; x < viewW; x += image.width) paintImage(image, x, y2, image.width, image.height);
    }
    ctx.restore();
  }
  function drawShopItems(x, y2, w) {
    var _a;
    const copy = text();
    const items = generateItems(run, getRunLevels(run.runId)).filter((item) => item == null ? void 0 : item.cardId);
    const frozen = !!((_a = run.freeze) == null ? void 0 : _a.active);
    const count = items.length + 2;
    const pad = 10;
    let gap = w > 560 ? 14 : 8;
    let slotW = (w - pad * 2 - gap * (count - 1)) / count;
    if (slotW < 34) {
      gap = 4;
      slotW = (w - pad * 2 - gap * (count - 1)) / count;
    }
    slotW = Math.min(60, Math.max(28, slotW));
    const rowW = count * slotW + (count - 1) * gap;
    const rowX = x + (w - rowW) / 2;
    const tileW = Math.min(46, (slotW - 2) / (1 + TILE_RATIO / 10));
    const tileH = tileW * TILE_RATIO;
    const pairH = tileH * 1.1;
    const titleH = 26;
    const rowH = pairH + 8 + 18;
    const rowY = y2 + pad + titleH + 14;
    const areaH = rowY - y2 + rowH + pad;
    ctx.fillStyle = alpha(getHueColor("crack")("70"), 0.3);
    roundRect(ctx, x, y2, w, areaH, 12);
    ctx.fill();
    ctx.fillStyle = getHueColor("crack")("30");
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.font = `16px ${FONT}`;
    ctx.fillText(copy.shop.buyTiles, x + pad, y2 + pad + titleH / 2, w * 0.42);
    ctx.font = `13px ${FONT}`;
    const money = `$${run.money}`;
    const pillW = Math.max(32, ctx.measureText(money).width + 14);
    const right = x + w - pad;
    drawCoinsPill(right - pillW, y2 + pad + (titleH - 18) / 2, money);
    ctx.fillStyle = getHueColor("crack")("30");
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.font = `14px ${FONT}`;
    ctx.fillText(copy.common.coins, right - pillW - 6, y2 + pad + titleH / 2);
    items.forEach((item, index) => {
      const same = deck.filterBy({ cardId: item.cardId });
      const upgrading = getCard(item.cardId).colors.some((color2) => getNextMaterial(same, color2) !== "bone");
      const remain = remainingCopies(run, item.cardId);
      const stocked = remain > 0 && !run.items.some((owned) => owned.id === item.id);
      drawShopSlot({
        id: item.id,
        index,
        x: rowX + index * (slotW + gap),
        y: rowY,
        w: slotW,
        h: rowH,
        tileW,
        pairH,
        disabled: frozen || !stocked || item.cost > run.money || deck.size >= DECK_CAPACITY,
        frozen,
        selected: (upgradeItem == null ? void 0 : upgradeItem.id) === item.id,
        pulse: upgrading && !frozen && stocked,
        cost: item.cost,
        remain,
        onTap: () => {
          if (stocked) onShopItem(item);
        },
        spotlight: run.tutorialStep === 1 && index === 0,
        paint: (left, top, fade) => drawTilePair(item.cardId, left, top, tileW, "bone", fade)
      });
    });
    const action = (offset, id, hue, kind, cost, disabled, selected, onTap, spotlight) => {
      drawShopSlot({
        id,
        index: items.length + offset,
        x: rowX + (items.length + offset) * (slotW + gap),
        y: rowY,
        w: slotW,
        h: rowH,
        tileW,
        pairH,
        disabled,
        frozen: false,
        selected,
        pulse: false,
        cost,
        onTap,
        spotlight,
        paint: (left, top) => drawShopIcon(left, top, tileW, tileH, hue, kind)
      });
    };
    action(0, "reroll", "bam", "dice", REROLL_COST, run.money < REROLL_COST, false, () => rerollShop(), run.tutorialStep === 2);
    action(1, "freeze", "dot", "snow", 0, false, frozen, () => freezeShop(), run.tutorialStep === 3);
    return areaH;
  }
  function drawRemainBadge(right, y2, count) {
    const label = `剩${count}`;
    ctx.save();
    ctx.font = `bold 10px ${FONT}`;
    const width = ctx.measureText(label).width + 8;
    const height = 14;
    const x = right - width;
    ctx.fillStyle = "rgba(18,12,8,0.82)";
    roundRect(ctx, x, y2, width, height, 7);
    ctx.fill();
    ctx.fillStyle = "#fff3c4";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, x + width / 2, y2 + height / 2);
    ctx.restore();
  }
  function drawShopSlot(slot) {
    const bob = shopBob(slot.index);
    const slide = shopSlide(slot.index);
    const tilt = slot.selected ? 0 : tiltOf(slot.id) + bob.rot;
    const scale = (slot.selected ? 1.12 : 1) * (slot.pulse ? 1 + 0.045 * Math.sin(performance.now() / 220) : 1);
    const fade = slot.disabled ? 0.72 : 1;
    const visualW = slot.tileW * (1 + TILE_RATIO / 10);
    const left = slot.x + (slot.w - visualW) / 2;
    ctx.save();
    ctx.globalAlpha = fade;
    const cx = slot.x + slot.w / 2;
    const cy = slot.y + slot.pairH / 2;
    ctx.translate(cx + slide, cy + bob.dy);
    ctx.rotate(tilt * Math.PI / 180);
    ctx.scale(scale, scale);
    ctx.translate(-cx, -cy);
    slot.paint(left, slot.y, fade);
    if (slot.frozen) {
      ctx.globalAlpha = 0.34 * fade;
      ctx.fillStyle = "#8ec0ea";
      roundRect(ctx, slot.x, slot.y - 2, slot.w, slot.pairH + 4, 8);
      ctx.fill();
    }
    ctx.globalAlpha = fade;
    const cost = `$${slot.cost}`;
    ctx.font = `13px ${FONT}`;
    const pillW = Math.max(28, ctx.measureText(cost).width + 14);
    drawCoinsPill(slot.x + (slot.w - pillW) / 2, slot.y + slot.pairH + 8, cost);
    ctx.restore();
    if (slot.remain != null) drawRemainBadge(left + visualW, slot.y + slot.pairH - 14, slot.remain);
    hits.push({ x: slot.x, y: slot.y, w: slot.w, h: slot.h, onTap: slot.onTap });
    if (!slot.spotlight) return;
    noteTutorialFocus({ x: slot.x - 4, y: slot.y - 8, w: slot.w + 8, h: slot.h + 10 }, () => {
      drawShopSlot({ ...slot, spotlight: false });
    });
  }
  function drawOwnedDeck(x, y2, w, h) {
    if (h < 36) return;
    const copy = text();
    ctx.fillStyle = alpha(getHueColor("dot")("70"), 0.3);
    roundRect(ctx, x, y2, w, h, 12);
    ctx.fill();
    const pad = 10;
    ctx.fillStyle = getHueColor("dot")("30");
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.font = `16px ${FONT}`;
    ctx.fillText(
      `${copy.common.yourDeck} (${deck.all.length * 2} / ${DECK_CAPACITY})`,
      x + pad,
      y2 + 18,
      w - pad * 2
    );
    const view2 = { x: x + pad, y: y2 + 34, w: w - pad * 2, h: Math.max(0, h - 44) };
    deckView = view2;
    const owned = sortedDeckTiles();
    if (!owned.length || view2.h < 8) {
      deckScrollMax = 0;
      return;
    }
    const gapX = 2;
    const gapY = 6;
    const tileW = Math.max(22, Math.min(40, (view2.w - 6 * gapX) / 7 / (1 + TILE_RATIO / 10)));
    const spanW = tileW * (1 + TILE_RATIO / 10);
    const spanH = tileW * TILE_RATIO * 1.1;
    const cols = Math.max(1, Math.floor((view2.w + gapX) / (spanW + gapX)));
    const rows = Math.ceil(owned.length / cols);
    const contentH = rows * spanH + Math.max(0, rows - 1) * gapY;
    deckScrollMax = Math.max(0, contentH - view2.h);
    deckScroll = Math.min(deckScroll, deckScrollMax);
    ctx.save();
    ctx.beginPath();
    ctx.rect(view2.x, view2.y, view2.w, view2.h);
    ctx.clip();
    owned.forEach((tile, index) => {
      var _a;
      const col = index % cols;
      const row = Math.floor(index / cols);
      const px = view2.x + col * (spanW + gapX);
      const py = view2.y + row * (spanH + gapY) - deckScroll;
      if (py > view2.y + view2.h + 8 || py + spanH < view2.y - 8) return;
      const fall = deckFall(index, spanW, spanH);
      if ((fall == null ? void 0 : fall.alpha) === 0) return;
      ctx.save();
      if (fall) {
        ctx.translate(px + spanW / 2, py + spanH / 2);
        ctx.translate(fall.dx, fall.dy);
        ctx.scale(fall.scale, fall.scale);
        ctx.translate(-(px + spanW / 2), -(py + spanH / 2));
      }
      drawTilePair(tile.cardId, px, py, tileW, tile.material, (_a = fall == null ? void 0 : fall.alpha) != null ? _a : 1);
      ctx.restore();
    });
    ctx.restore();
    if (deckScrollMax > 0) {
      const thumbH = Math.max(28, view2.h * (view2.h / contentH));
      const thumbY = view2.y + (view2.h - thumbH) * (deckScroll / deckScrollMax);
      ctx.fillStyle = alpha(getHueColor("dot")("30"), 0.55);
      roundRect(ctx, view2.x + view2.w - 4, thumbY, 3, thumbH, 2);
      ctx.fill();
    }
  }
  function sortedDeckTiles() {
    const order = {};
    getRunLevels(run.runId).forEach((level, index) => {
      for (const item of level.tileItems) {
        const suit = getCard(item.cardId).suit;
        if (!(suit in order)) order[suit] = index;
      }
    });
    return [...deck.all].sort((a2, b) => {
      var _a, _b;
      const left = getCard(a2.cardId);
      const right = getCard(b.cardId);
      const orderDelta = ((_a = order[left.suit]) != null ? _a : 99) - ((_b = order[right.suit]) != null ? _b : 99);
      if (orderDelta !== 0) return orderDelta;
      if (left.suit !== right.suit) return left.suit < right.suit ? -1 : 1;
      if (left.rank === right.rank) return 0;
      return left.rank < right.rank ? -1 : 1;
    });
  }
  function drawTilePair(cardId, x, y2, width, material = "bone", fade = 1) {
    const side = width * TILE_RATIO / 10;
    drawLooseTile(cardId, x + side, y2 + side, width, material, fade);
    drawLooseTile(cardId, x, y2, width, material, fade);
  }
  function drawShopIcon(x, y2, tileW, tileH, hue, kind) {
    const size = Math.min(tileW, 45);
    const ix = x + (tileW - size) / 2;
    const iy = y2 + Math.max(0, (tileH - size) / 2);
    const shade = getHueColor(hue);
    const gradient = ctx.createLinearGradient(ix, iy, ix, iy + size);
    gradient.addColorStop(0, alpha(shade("50"), 0.65));
    gradient.addColorStop(1, alpha(shade("40"), 0.95));
    ctx.fillStyle = gradient;
    roundRect(ctx, ix, iy, size, size, 8);
    ctx.fill();
    ctx.strokeStyle = shade("30");
    ctx.lineWidth = 1;
    ctx.stroke();
    const ink = shade("90");
    if (kind === "dice") drawDice(ix + size / 2, iy + size / 2, size, ink);
    else drawSnowflake(ix + size / 2, iy + size / 2, size, ink);
  }
  function drawDice(cx, cy, size, ink) {
    ctx.save();
    ctx.strokeStyle = ink;
    ctx.fillStyle = ink;
    ctx.lineWidth = Math.max(1.2, size * 0.06);
    const arm = size * 0.22;
    roundRect(ctx, cx - arm, cy - arm, arm * 2, arm * 2, 3);
    ctx.stroke();
    const radius = Math.max(1, size * 0.055);
    const step = arm * 0.5;
    for (const [dx, dy] of [
      [-step, -step],
      [step, -step],
      [0, 0],
      [-step, step],
      [step, step]
    ]) {
      ctx.beginPath();
      ctx.arc(cx + dx, cy + dy, radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  function drawSnowflake(cx, cy, size, ink) {
    ctx.save();
    ctx.strokeStyle = ink;
    ctx.lineWidth = Math.max(1.2, size * 0.07);
    ctx.lineCap = "round";
    const arm = size * 0.34;
    for (let i2 = 0; i2 < 6; i2++) {
      const angle = i2 / 6 * Math.PI * 2 - Math.PI / 2;
      const x2 = cx + Math.cos(angle) * arm;
      const y2 = cy + Math.sin(angle) * arm;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      const bx = cx + Math.cos(angle) * arm * 0.62;
      const by = cy + Math.sin(angle) * arm * 0.62;
      for (const turn of [-0.7, 0.7]) {
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(
          bx + Math.cos(angle + turn) * arm * 0.28,
          by + Math.sin(angle + turn) * arm * 0.28
        );
        ctx.stroke();
      }
    }
    ctx.restore();
  }
  function drawCoinsPill(x, y2, label) {
    const crack = getHueColor("crack");
    ctx.font = `13px ${FONT}`;
    const w = Math.max(28, ctx.measureText(label).width + 14);
    const h = 18;
    const gradient = ctx.createLinearGradient(x, y2, x, y2 + h);
    gradient.addColorStop(0, alpha(crack("50"), 0.85));
    gradient.addColorStop(1, alpha(crack("40"), 0.95));
    ctx.fillStyle = gradient;
    roundRect(ctx, x, y2, w, h, 9);
    ctx.fill();
    ctx.strokeStyle = crack("30");
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = crack("90");
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, x + w / 2, y2 + h / 2);
    return w;
  }
  function drawBoneButton(x, y2, w, h, label, onTap) {
    const shade = getHueColor("bone");
    const gradient = ctx.createLinearGradient(x, y2, x, y2 + h);
    gradient.addColorStop(0, alpha(shade("60"), 0.9));
    gradient.addColorStop(1, alpha(shade("50"), 0.98));
    ctx.fillStyle = gradient;
    roundRect(ctx, x, y2, w, h, 10);
    ctx.fill();
    ctx.strokeStyle = shade("30");
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = shade("90");
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `18px ${FONT}`;
    ctx.fillText(label, x + w / 2, y2 + h / 2, w - 16);
    hits.push({ x, y: y2, w, h, onTap });
  }
  function shopBob(index) {
    const phase = ((performance.now() / 1e3 - index) % 4 + 4) % 4;
    const wave = Math.sin(phase / 4 * Math.PI);
    return { dy: -5 * wave, rot: 3 * wave };
  }
  function shopSlide(index) {
    const t2 = (performance.now() - shopRowAt - index * 50) / 100;
    if (t2 >= 1) return 0;
    if (t2 <= 0) return -36;
    return -36 * (1 - t2);
  }
  function tiltOf(id) {
    let value = shopTilt.get(id);
    if (value === void 0) {
      value = 5 - Math.random() * 10;
      shopTilt.set(id, value);
    }
    return value;
  }
  function deckFall(index, spanW, spanH) {
    const t2 = (performance.now() - shopAt - index * 15) / 400;
    if (t2 >= 1) return null;
    if (t2 <= 0) return { dx: -spanW * 0.45, dy: -spanH * 0.65, scale: 1.3, alpha: 0 };
    const eased = bounceEase(Math.min(1, t2));
    return {
      dx: -spanW * 0.45 * (1 - eased),
      dy: -spanH * 0.65 * (1 - eased),
      scale: 1.3 - 0.3 * eased,
      alpha: Math.min(1, Math.max(0, eased))
    };
  }
  function shopTutorialLines() {
    const copy = text().tutorial;
    const step = run.tutorialStep;
    if (step === 1) return [copy.shop1];
    if (step === 2) return [copy.shop2];
    if (step === 3) return [copy.shop3];
    if (step === 4) return [copy.material1];
    return [];
  }
  function drawShopTutorial() {
    const lines = shopTutorialLines();
    if (!lines.length) return;
    const tail = run.tutorialStep === 4 ? 116 : 0;
    drawTutorialWash(`shop-${run.tutorialStep}`, lines, () => {
      run.tutorialStep = Number(run.tutorialStep) + 1;
    }, tail, run.tutorialStep === 4 ? (y2) => drawMaterialLesson(y2) : void 0);
  }
  function drawMaterialLesson(y2) {
    drawFusionRow(y2, ["bone", "bone", "bone", "topaz"]);
    drawFusionRow(y2 + 62, ["topaz", "topaz", "topaz", "sapphire"]);
  }
  function drawFusionRow(y2, materials) {
    const tileW = 32;
    const tileH = tileW * TILE_RATIO;
    const gap = 6;
    const markW = 16;
    const total = materials.length * tileW + (materials.length - 1) * (gap * 2 + markW);
    let x = (viewW - total) / 2;
    materials.forEach((material, index) => {
      if (index > 0) {
        ctx.fillStyle = getHueColor("bone")("10");
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `22px ${FONT}`;
        ctx.fillText(index === materials.length - 1 ? "=" : "+", x + gap + markW / 2, y2 + tileH / 2);
        x += gap * 2 + markW;
      }
      ctx.save();
      ctx.translate(x + tileW / 2, y2 + tileH / 2);
      ctx.rotate(5 * Math.PI / 180);
      ctx.translate(-32 / 2, -46.22222222222222 / 2);
      drawLooseTile("dot1", 0, 0, tileW, material);
      ctx.restore();
      x += tileW;
    });
  }
  function onShopItem(item) {
    var _a;
    if (((_a = run.freeze) == null ? void 0 : _a.active) || item.cost > run.money || deck.size >= DECK_CAPACITY) return;
    const same = deck.filterBy({ cardId: item.cardId });
    const upgrading = getCard(item.cardId).colors.some((color2) => getNextMaterial(same, color2) !== "bone");
    run.tutorialStep = Number(run.tutorialStep) + 1;
    if (!upgrading) {
      try {
        buyTile({ run, item, deck });
      } catch (e2) {
        return;
      }
      return;
    }
    upgradeItem = item;
  }
  function drawUpgrade(item) {
    const copy = text();
    const colors = getCard(item.cardId).colors;
    const cols = viewW >= 360 ? 2 : 1;
    const rows = Math.ceil(colors.length / cols);
    const w = Math.min(440, viewW - 32);
    const h = Math.min(viewH - 32, 108 + rows * 60 + 64);
    const x = (viewW - w) / 2;
    const y2 = Math.max(16, (viewH - h) / 2);
    hits.push({ x, y: y2, w, h, onTap: () => {
    } });
    panel(x, y2, w, h);
    ctx.fillStyle = "#3a2a1a";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `24px ${FONT}`;
    ctx.fillText(copy.shop.upgrade.title, x + w / 2, y2 + 36, w - 24);
    const same = deck.filterBy({ cardId: item.cardId });
    const gridBox = { x: x + 16, y: y2 + 64, w: w - 32, h: rows * 60 };
    const cells = grid(colors.length, gridBox, 8, cols);
    colors.forEach((color2, index) => {
      const material = getNextMaterial(same, color2);
      const label = `${copy.color[color2]} ${copy.material[material]}`;
      const cell = cells[index];
      button(cell.x, cell.y, cell.w, Math.min(52, cell.h), label, () => {
        try {
          upgradeTile({ run, item, deck, path: color2 });
        } catch (e2) {
          return;
        }
        upgradeItem = null;
      }, "#3b9a36");
    });
    const bw = Math.min(140, w - 32);
    button(x + (w - bw) / 2, y2 + h - 56, bw, 44, copy.common.close, () => {
      upgradeItem = null;
      play("click");
    }, "#4c4635");
  }
  function rerollShop() {
    if (REROLL_COST > run.money) return;
    batch(() => {
      run.tutorialStep = Number(run.tutorialStep) + 1;
      if (run.freeze && !run.freeze.active) run.freeze = void 0;
      run.money -= REROLL_COST;
      run.reroll += 1;
    });
    play("dice");
  }
  function freezeShop() {
    run.tutorialStep = Number(run.tutorialStep) + 1;
    play("freeze");
    if (run.freeze) {
      run.freeze.active = !run.freeze.active;
      return;
    }
    run.freeze = { round: run.round, reroll: run.reroll, active: true };
  }
  function continueRun() {
    const previousKey = `${run.runId}-${run.round}`;
    batch(() => {
      run.stage = "game";
      run.round += 1;
      initializeTileState(previousKey, deck.all, tiles);
      setMutable(game, initialGameState(previousKey));
    });
    upgradeItem = null;
    play("click");
  }
  function drawEnd() {
    const copy = text();
    const box = sheet(480);
    panel(box.x, box.y, box.w, box.h);
    ctx.fillStyle = "#3a2a1a";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `36px ${FONT}`;
    ctx.fillText(copy.end.title, box.x + box.w / 2, box.y + box.h * 0.16, box.w - 32);
    ctx.font = `20px ${FONT}`;
    ctx.fillText(copy.end.subtitle, box.x + box.w / 2, box.y + box.h * 0.26, box.w - 32);
    ctx.fillText(`${copy.end.totalPoints} ${run.totalPoints}`, box.x + box.w / 2, box.y + box.h * 0.36, box.w - 32);
    ctx.fillText(`${copy.end.attempts} ${run.attempts + 1}`, box.x + box.w / 2, box.y + box.h * 0.44, box.w - 32);
    ctx.fillText(`${copy.end.difficulty} ${copy.mode[run.difficulty].tag}`, box.x + box.w / 2, box.y + box.h * 0.52, box.w - 32);
    const bw = Math.min(240, box.w - 48);
    button(box.x + (box.w - bw) / 2, box.y + box.h - 88, bw, 52, copy.end.newAdventure, () => {
      view = "new";
      play("click");
    }, "#3b9a36");
  }
  function drawLooseTile(cardId, x, y2, width, material = "bone", fade = 1) {
    var _a;
    const height = width * TILE_RATIO;
    const image = (_a = images.get(`tiles/${cardId}.webp`)) != null ? _a : images.get(`tiles/${cardId}1.webp`);
    drawTileBlock(x, y2, width, height, material, fade);
    if (image == null ? void 0 : image.width) {
      const padX = Math.max(1, width * 0.05);
      const padY = padX * TILE_RATIO;
      ctx.save();
      ctx.globalAlpha = fade;
      paintImage(image, x + padX, y2 + padY, width - padX * 2, height - padY * 2);
      ctx.restore();
    }
  }
  function noteTutorialFocus(box, paint) {
    tutorialHighlight = box;
    tutorialReplay = paint;
  }
  function noteTutorial(key) {
    if (tutorialKey === key) return;
    tutorialKey = key;
    tutorialAt = performance.now();
  }
  function tutorialTextBias() {
    if (!tutorialHighlight) return 0;
    const mid = tutorialHighlight.y + tutorialHighlight.h / 2;
    if (mid < viewH * 0.38) return viewH * 0.06;
    if (mid > viewH * 0.62) return -viewH * 0.08;
    return 0;
  }
  function tutorialPieces(source) {
    const pieces = [];
    const pattern = /<span class=\{\{(\w+)\}\}>([\s\S]*?)<\/span>/g;
    let cursor = 0;
    let match = pattern.exec(source);
    while (match) {
      const index = match.index;
      if (index > cursor) pieces.push({ text: source.slice(cursor, index) });
      const name = match[1];
      const hue = name === "crackClass" || name === "whatajongClass" ? "crack" : name === "bamClass" ? "bam" : name === "dotClass" ? "dot" : void 0;
      if (match[2]) pieces.push({ text: match[2], hue });
      cursor = index + match[0].length;
      match = pattern.exec(source);
    }
    if (cursor < source.length) pieces.push({ text: source.slice(cursor) });
    return pieces;
  }
  function canBreakBefore(ch) {
    var _a;
    const code = (_a = ch.codePointAt(0)) != null ? _a : 0;
    return code >= 11904 && code <= 40959 || code >= 63744 && code <= 64255 || code >= 65280 && code <= 65519 || code >= 131072 && code <= 195103;
  }
  function wrapTutorial(pieces, maxWidth) {
    const tokens = [];
    const sticky = /^[，。！？、；：」』）】》…·,.!?;:)\]}]$/;
    for (const piece of pieces) {
      let word = "";
      const pushWord = () => {
        if (!word) return;
        tokens.push({ text: word, hue: piece.hue });
        word = "";
      };
      for (const ch of piece.text) {
        if (/\s/.test(ch) || canBreakBefore(ch)) {
          pushWord();
          tokens.push({ text: ch, hue: piece.hue });
          continue;
        }
        word += ch;
      }
      pushWord();
    }
    const lines = [];
    let current = [];
    let width = 0;
    const flush = () => {
      while (current[0] && !current[0].text.trim()) current.shift();
      while (current.length && !current[current.length - 1].text.trim()) current.pop();
      if (!current.length) {
        width = 0;
        return;
      }
      const merged = [];
      for (const piece of current) {
        const last = merged[merged.length - 1];
        if (last && last.hue === piece.hue) last.text += piece.text;
        else merged.push({ text: piece.text, hue: piece.hue });
      }
      lines.push({
        pieces: merged,
        width: merged.reduce((sum, piece) => sum + ctx.measureText(piece.text).width, 0)
      });
      current = [];
      width = 0;
    };
    for (const token of tokens) {
      const tokenWidth = ctx.measureText(token.text).width;
      const overflow = width > 0 && width + tokenWidth > maxWidth;
      if (overflow && sticky.test(token.text)) {
        current.push(token);
        width += tokenWidth;
        continue;
      }
      if (overflow && tokenWidth <= maxWidth) flush();
      if (tokenWidth <= maxWidth) {
        if (!token.text.trim() && !current.length) continue;
        current.push(token);
        width += tokenWidth;
        continue;
      }
      let rest = token.text;
      while (rest) {
        let count = rest.length;
        const room = width > 0 ? maxWidth - width : maxWidth;
        while (count > 1 && ctx.measureText(rest.slice(0, count)).width > room) count -= 1;
        if (ctx.measureText(rest.slice(0, count)).width > room) {
          if (current.length) {
            flush();
            continue;
          }
          count = 1;
        }
        const slice = rest.slice(0, count);
        current.push({ text: slice, hue: token.hue });
        width += ctx.measureText(slice).width;
        rest = rest.slice(count);
        if (rest) flush();
      }
    }
    flush();
    return lines;
  }
  function drawTutorialCopy(paragraphs, maxWidth, tail) {
    const size = viewW >= 800 ? 40 : viewW >= 520 ? 32 : 24;
    const lineH = size * 1.3;
    const gap = viewW >= 520 ? 32 : 24;
    ctx.font = `${size}px ${FONT}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    const blocks = paragraphs.map((paragraph) => wrapTutorial(tutorialPieces(paragraph), maxWidth));
    const textH = blocks.reduce((sum, lines) => sum + Math.max(lines.length, 1) * lineH, 0) + gap * Math.max(0, blocks.length - 1);
    const total = textH + (tail > 0 ? 20 + tail : 0);
    let y2 = (viewH - total) / 2 + tutorialTextBias();
    if (tutorialHighlight && y2 < tutorialHighlight.y + tutorialHighlight.h + 16 && y2 + textH > tutorialHighlight.y - 16) {
      const above = tutorialHighlight.y - 24 - total;
      y2 = above >= 16 ? above : tutorialHighlight.y + tutorialHighlight.h + 24;
    }
    y2 = Math.max(16, Math.min(y2, Math.max(16, viewH - total - 16)));
    const top = y2;
    const bone = getHueColor("bone")("10");
    blocks.forEach((lines, blockIndex) => {
      if (blockIndex > 0) y2 += gap;
      for (const line of lines) {
        let x = (viewW - line.width) / 2;
        for (const piece of line.pieces) {
          ctx.fillStyle = piece.hue ? getHueColor(piece.hue)("40") : bone;
          ctx.fillText(piece.text, x, y2 + lineH / 2);
          x += ctx.measureText(piece.text).width;
        }
        y2 += lineH;
      }
    });
    const widths = blocks.flatMap((lines) => lines.map((line) => line.width));
    const used = widths.length ? Math.max(...widths) : maxWidth;
    const boxW = Math.min(maxWidth, Math.max(used, 40));
    return { x: (viewW - boxW) / 2, y: top, w: boxW, h: textH };
  }
  function drawTutorialArrow(target, textBox) {
    const tx = target.x + target.w / 2;
    const ty = target.y + target.h / 2;
    const fromX = textBox.x + textBox.w / 2;
    const fromY = textBox.y + textBox.h / 2;
    const dx = tx - fromX;
    const dy = ty - fromY;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    const exit = Math.min(
      Math.abs(ux) < 1e-3 ? Number.POSITIVE_INFINITY : textBox.w / 2 / Math.abs(ux),
      Math.abs(uy) < 1e-3 ? Number.POSITIVE_INFINITY : textBox.h / 2 / Math.abs(uy)
    );
    const startX = fromX + ux * (exit + 12);
    const startY = fromY + uy * (exit + 12);
    const pull = Math.min(34, len * 0.16);
    const endX = tx - ux * pull;
    const endY = ty - uy * pull;
    if (Math.hypot(endX - startX, endY - startY) < 18) return;
    const bend = Math.min(64, Math.hypot(endX - startX, endY - startY) * 0.22);
    const cx = (startX + endX) / 2 - uy * bend;
    const cy = (startY + endY) / 2 + ux * bend;
    ctx.save();
    ctx.strokeStyle = "#222221";
    ctx.fillStyle = "#222221";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.quadraticCurveTo(cx, cy, endX, endY);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(startX, startY, 4.5, 0, Math.PI * 2);
    ctx.fill();
    const tangent = Math.hypot(endX - cx, endY - cy) || 1;
    const hx = (endX - cx) / tangent;
    const hy = (endY - cy) / tangent;
    ctx.beginPath();
    ctx.moveTo(endX + hx * 2, endY + hy * 2);
    ctx.lineTo(endX - hx * 16 - hy * 8, endY - hy * 16 + hx * 8);
    ctx.lineTo(endX - hx * 16 + hy * 8, endY - hy * 16 - hx * 8);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  function drawTutorialWash(key, paragraphs, onTap, tail = 0, paintTail) {
    noteTutorial(key);
    const fade = easeInOut(Math.min(1, (performance.now() - tutorialAt) / 1e3));
    ctx.save();
    ctx.globalAlpha = fade;
    const cx = viewW / 2;
    const cy = viewH / 2;
    const radius = Math.max(viewW, viewH) * 0.72;
    const wash = ctx.createRadialGradient(cx, cy, radius * 0.18, cx, cy, radius);
    wash.addColorStop(0, "rgba(255,255,255,0.95)");
    wash.addColorStop(0.3, "rgba(255,255,255,0.95)");
    wash.addColorStop(1, "rgba(255,255,255,0.6)");
    ctx.fillStyle = wash;
    ctx.fillRect(0, 0, viewW, viewH);
    const textBox = drawTutorialCopy(paragraphs, Math.min(640, Math.max(120, viewW - 64)), tail);
    if (paintTail) paintTail(textBox.y + textBox.h + 20);
    if (tutorialHighlight) drawTutorialArrow(tutorialHighlight, textBox);
    ctx.restore();
    hits.push({ x: 0, y: 0, w: viewW, h: viewH, onTap });
    tutorialReplay == null ? void 0 : tutorialReplay();
  }
  function panel(x, y2, w, h) {
    ctx.fillStyle = "rgba(255,250,243,0.92)";
    roundRect(ctx, x, y2, w, h, 16);
    ctx.fill();
  }
  function button(x, y2, w, h, label, onTap, fillColor) {
    ctx.fillStyle = fillColor;
    roundRect(ctx, x, y2, w, h, 10);
    ctx.fill();
    ctx.fillStyle = "#fffaf3";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `18px ${FONT}`;
    ctx.fillText(label, x + w / 2, y2 + h / 2, w - 16);
    hits.push({ x, y: y2, w, h, onTap });
  }
  function wrapText(message, x, y2, width, lineHeight, fontSize, color2 = "#3a2a1a") {
    ctx.fillStyle = color2;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.font = `${fontSize} ${FONT}`;
    const lines = message.split("\n");
    let cursor = y2;
    for (const line of lines) {
      let rest = line;
      while (rest.length > 0) {
        let count = rest.length;
        while (count > 1 && ctx.measureText(rest.slice(0, count)).width > width) count -= 1;
        ctx.fillText(rest.slice(0, count), x, cursor);
        rest = rest.slice(count);
        cursor += lineHeight;
      }
      if (line.length === 0) cursor += lineHeight;
    }
  }
  function roundRect(context, x, y2, w, h, r2) {
    const radius = Math.max(0, Math.min(r2, w / 2, h / 2));
    context.beginPath();
    context.moveTo(x + radius, y2);
    context.arcTo(x + w, y2, x + w, y2 + h, radius);
    context.arcTo(x + w, y2 + h, x, y2 + h, radius);
    context.arcTo(x, y2 + h, x, y2, radius);
    context.arcTo(x, y2, x + w, y2, radius);
    context.closePath();
  }
  if (typeof wx !== "undefined") boot();
})();
