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
  var crypto = g.crypto;
  var navigator = g.navigator;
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
  const en$1 = {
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
      quickClear: "skip",
      background: "scene",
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
      points: "{{points}} pts"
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
      quickClear: "通关",
      background: "背景",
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
      points: "{{points}} 分"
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
    const fs2 = wx.getFileSystemManager();
    const queue = [...SOUND_TRACKS];
    const pump = () => {
      const track = queue.shift();
      if (!track) return;
      const next = () => setTimeout(pump, 80);
      fs2.readFile({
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
  function playMusic(song) {
    if (typeof wx === "undefined" || !audioReady) return;
    if (!musicCtx) {
      musicCtx = wx.createInnerAudioContext();
      musicCtx.src = audioUrl("music/sprite.mp3");
      musicCtx.onTimeUpdate(() => {
        if (!musicCtx || !currentSong) return;
        const clip2 = MUSIC[currentSong];
        const end = clip2.start + clip2.duration;
        if (musicCtx.currentTime >= end - 0.2) {
          musicCtx.seek(clip2.start);
        }
      });
    }
    if (currentSong === song) {
      syncMusicVolume();
      return;
    }
    currentSong = song;
    const clip = MUSIC[song];
    musicCtx.seek(clip.start);
    syncMusicVolume();
    musicCtx.play();
  }
  function syncMusicVolume() {
    if (!musicCtx) return;
    musicCtx.volume = readMusicVolume();
  }
  const equalFn = (a2, b2) => a2 === b2;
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
  function createRoot(fn2, detachedOwner) {
    const listener = Listener, owner = Owner, unowned = fn2.length === 0, current = owner, root = unowned ? UNOWNED : {
      owned: null,
      cleanups: null,
      context: current ? current.context : null,
      owner: current
    }, updateFn = unowned ? fn2 : () => fn2(() => untrack(() => cleanNode(root)));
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
  function createEffect(fn2, value, options) {
    runEffects = runUserEffects;
    const c2 = createComputation(fn2, value, false, STALE);
    c2.user = true;
    Effects ? Effects.push(c2) : updateComputation(c2);
  }
  function batch(fn2) {
    return runUpdates(fn2, false);
  }
  function untrack(fn2) {
    if (Listener === null) return fn2();
    const listener = Listener;
    Listener = null;
    try {
      if (ExternalSourceConfig) ;
      return fn2();
    } finally {
      Listener = listener;
    }
  }
  function onCleanup(fn2) {
    if (Owner === null) ;
    else if (Owner.cleanups === null) Owner.cleanups = [fn2];
    else Owner.cleanups.push(fn2);
    return fn2;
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
            const o2 = node.observers[i2];
            const TransitionRunning = Transition && Transition.running;
            if (TransitionRunning && Transition.disposed.has(o2)) ;
            if (TransitionRunning ? !o2.tState : !o2.state) {
              if (o2.pure) Updates.push(o2);
              else Effects.push(o2);
              if (o2.observers) markDownstream(o2);
            }
            if (!TransitionRunning) o2.state = STALE;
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
  function createComputation(fn2, init, pure, state = STALE, options) {
    const c2 = {
      fn: fn2,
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
  function runUpdates(fn2, init) {
    if (Updates) return fn2();
    let wait = false;
    if (!init) Updates = [];
    if (Effects) wait = true;
    else Effects = [];
    ExecCount++;
    try {
      const res = fn2();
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
      const o2 = node.observers[i2];
      if (!o2.state) {
        o2.state = PENDING;
        if (o2.pure) Updates.push(o2);
        else Effects.push(o2);
        o2.observers && markDownstream(o2);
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
    let p2 = value[$PROXY];
    if (!p2) {
      Object.defineProperty(value, $PROXY, {
        value: p2 = new Proxy(value, proxyTraps$1)
      });
      if (!Array.isArray(value)) {
        const keys = Object.keys(value), desc = Object.getOwnPropertyDescriptors(value);
        for (let i2 = 0, l2 = keys.length; i2 < l2; i2++) {
          const prop = keys[i2];
          if (desc[prop].get) {
            Object.defineProperty(value, prop, {
              enumerable: desc[prop].enumerable,
              get: desc[prop].get.bind(p2)
            });
          }
        }
      }
    }
    return p2;
  }
  function isWrappable(obj) {
    let proto;
    return obj != null && typeof obj === "object" && (obj[$PROXY] || !(proto = Object.getPrototypeOf(obj)) || proto === Object.prototype || Array.isArray(obj));
  }
  function unwrap(item, set = /* @__PURE__ */ new Set()) {
    let result, unwrapped, v2, prop;
    if (result = item != null && item[$RAW]) return result;
    if (!isWrappable(item) || set.has(item)) return item;
    if (Array.isArray(item)) {
      if (Object.isFrozen(item)) item = item.slice(0);
      else set.add(item);
      for (let i2 = 0, l2 = item.length; i2 < l2; i2++) {
        v2 = item[i2];
        if ((unwrapped = unwrap(v2, set)) !== v2) item[i2] = unwrapped;
      }
    } else {
      if (Object.isFrozen(item)) item = Object.assign({}, item);
      else set.add(item);
      const keys = Object.keys(item), desc = Object.getOwnPropertyDescriptors(item);
      for (let i2 = 0, l2 = keys.length; i2 < l2; i2++) {
        prop = keys[i2];
        if (desc[prop].get) continue;
        v2 = item[prop];
        if ((unwrapped = unwrap(v2, set)) !== v2) item[prop] = unwrapped;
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
        const { from = 0, to: to2 = current.length - 1, by = 1 } = part;
        for (let i2 = from; i2 <= to2; i2 += by) {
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
    desc.set = (v2) => target[$PROXY][property] = v2;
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
    let p2 = value[$PROXY];
    if (!p2) {
      Object.defineProperty(value, $PROXY, {
        value: p2 = new Proxy(value, proxyTraps)
      });
      const keys = Object.keys(value), desc = Object.getOwnPropertyDescriptors(value);
      const proto = Object.getPrototypeOf(value);
      const isClass = proto !== null && value !== null && typeof value === "object" && !Array.isArray(value) && proto !== Object.prototype;
      if (isClass) {
        const descriptors = Object.getOwnPropertyDescriptors(proto);
        keys.push(...Object.keys(descriptors));
        Object.assign(desc, descriptors);
      }
      for (let i2 = 0, l2 = keys.length; i2 < l2; i2++) {
        const prop = keys[i2];
        if (isClass && prop === "constructor") continue;
        if (desc[prop].get) {
          const get = desc[prop].get.bind(p2);
          Object.defineProperty(value, prop, {
            get,
            configurable: true
          });
        }
        if (desc[prop].set) {
          const og = desc[prop].set, set = (v2) => batch(() => og.call(p2, v2));
          Object.defineProperty(value, prop, {
            set,
            configurable: true
          });
        }
      }
    }
    return p2;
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
        let i2, j2, start, end, newEnd, item, newIndicesNext, keyVal;
        for (start = 0, end = Math.min(previous.length, target.length); start < end && (previous[start] === target[start] || key && previous[start] && target[start] && previous[start][key] === target[start][key]); start++) {
          applyState(target[start], previous, start, merge, key);
        }
        const temp = new Array(target.length), newIndices = /* @__PURE__ */ new Map();
        for (end = previous.length - 1, newEnd = target.length - 1; end >= start && newEnd >= start && (previous[end] === target[newEnd] || key && previous[end] && target[newEnd] && previous[end][key] === target[newEnd][key]); end--, newEnd--) {
          temp[newEnd] = previous[end];
        }
        if (start > newEnd || start > end) {
          for (j2 = start; j2 <= newEnd; j2++) setProperty(previous, j2, target[j2]);
          for (; j2 < target.length; j2++) {
            setProperty(previous, j2, temp[j2]);
            applyState(target[j2], previous, j2, merge, key);
          }
          if (previous.length > target.length) setProperty(previous, "length", target.length);
          return;
        }
        newIndicesNext = new Array(newEnd + 1);
        for (j2 = newEnd; j2 >= start; j2--) {
          item = target[j2];
          keyVal = key && item ? item[key] : item;
          i2 = newIndices.get(keyVal);
          newIndicesNext[j2] = i2 === void 0 ? -1 : i2;
          newIndices.set(keyVal, j2);
        }
        for (i2 = start; i2 <= end; i2++) {
          item = previous[i2];
          keyVal = key && item ? item[key] : item;
          j2 = newIndices.get(keyVal);
          if (j2 !== void 0 && j2 !== -1) {
            temp[j2] = previous[i2];
            j2 = newIndicesNext[j2];
            newIndices.set(keyVal, j2);
          }
        }
        for (j2 = start; j2 < target.length; j2++) {
          if (j2 in temp) {
            setProperty(previous, j2, temp[j2]);
            applyState(target[j2], previous, j2, merge, key);
          } else setProperty(previous, j2, target[j2]);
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
    const { merge, key = "id" } = options, v2 = unwrap(value);
    return (state) => {
      if (!isWrappable(state) || !isWrappable(v2)) return v2;
      const res = applyState(
        v2,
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
  function produce(fn2) {
    return (state) => {
      if (isWrappable(state)) {
        let proxy;
        if (!(proxy = producers.get(state))) {
          producers.set(state, proxy = new Proxy(state, setterTraps));
        }
        fn2(proxy);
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
  var s$2 = { done: false, hasNext: false };
  function C$1(t2, ...o2) {
    let n2 = t2, u2 = o2.map((e2) => "lazy" in e2 ? A$1(e2) : void 0), p2 = 0;
    for (; p2 < o2.length; ) {
      if (u2[p2] === void 0 || !B$1(n2)) {
        let i2 = o2[p2];
        n2 = i2(n2), p2 += 1;
        continue;
      }
      let r2 = [];
      for (let i2 = p2; i2 < o2.length; i2++) {
        let l2 = u2[i2];
        if (l2 === void 0 || (r2.push(l2), l2.isSingle)) break;
      }
      let a2 = [];
      for (let i2 of n2) if (y$4(i2, a2, r2)) break;
      let { isSingle: s2 } = r2.at(-1);
      n2 = s2 ? a2[0] : a2, p2 += r2.length;
    }
    return n2;
  }
  function y$4(t2, o2, n2) {
    var _a;
    if (n2.length === 0) return o2.push(t2), false;
    let u2 = t2, p2 = s$2, e2 = false;
    for (let [r2, a2] of n2.entries()) {
      let { index: s2, items: i2 } = a2;
      if (i2.push(u2), p2 = a2(u2, s2, i2), a2.index += 1, p2.hasNext) {
        if ((_a = p2.hasMany) != null ? _a : false) {
          for (let l2 of p2.next) if (y$4(l2, o2, n2.slice(r2 + 1))) return true;
          return e2;
        }
        u2 = p2.next;
      }
      if (!p2.hasNext) break;
      p2.done && (e2 = true);
    }
    return p2.hasNext && o2.push(u2), e2;
  }
  function A$1(t2) {
    var _a;
    let { lazy: o2, lazyArgs: n2 } = t2, u2 = o2(...n2);
    return Object.assign(u2, { isSingle: (_a = o2.single) != null ? _a : false, index: 0, items: [] });
  }
  function B$1(t2) {
    return typeof t2 == "string" || typeof t2 == "object" && t2 !== null && Symbol.iterator in t2;
  }
  function y$3(t2, i2) {
    let a2 = i2.length - t2.length;
    if (a2 === 1) {
      let [n2, ...r2] = i2;
      return C$1(n2, { lazy: t2, lazyArgs: r2 });
    }
    if (a2 === 0) {
      let n2 = { lazy: t2, lazyArgs: i2 };
      return Object.assign((e2) => C$1(e2, n2), n2);
    }
    throw new Error("Wrong number of arguments");
  }
  function T$1(...e2) {
    return y$3(y$2, e2);
  }
  function y$2(e2) {
    let u2 = e2, n2 = /* @__PURE__ */ new Set();
    return (t2, i2, d2) => {
      let r2 = u2(t2, i2, d2);
      return n2.has(r2) ? s$2 : (n2.add(r2), { done: false, hasNext: true, next: t2 });
    };
  }
  function u$2(o2, n2, a2) {
    let t2 = (r2) => o2(r2, ...n2);
    return t2;
  }
  function u$1(r2, n2, o2) {
    let a2 = r2.length - n2.length;
    if (a2 === 0) return r2(...n2);
    if (a2 === 1) return u$2(r2, n2);
    throw new Error("Wrong number of arguments");
  }
  function a$2(e2, n2) {
    if (n2 === void 0) {
      let t2 = new Set(e2);
      return (r2) => t2.has(r2);
    }
    return n2.includes(e2);
  }
  function c$2(...e2) {
    return u$1(y$1, e2);
  }
  function y$1(e2, o2) {
    let r2 = {};
    for (let [a2, n2] of e2.entries()) {
      let d2 = o2(n2, a2, e2);
      r2[d2] = n2;
    }
    return r2;
  }
  function t$2(...r2) {
    return u$1(Object.entries, r2);
  }
  function c$1(...e2) {
    return u$1(d$1, e2);
  }
  var d$1 = (e2, o2) => {
    var _a;
    let n2 = {};
    for (let [a2, y2] of e2.entries()) {
      let r2 = o2(y2, a2, e2);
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
        const [$2, $$] = createSignal(void 0, triggerCacheOptions);
        __privateGet(this, _map).set(key, trigger = { $: $2, $$, n: 1 });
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
  function difference(a2, b2) {
    return new Set([...a2].filter((item) => !b2.has(item)));
  }
  function intersection(a2, b2) {
    return new Set([...a2].filter((item) => b2.has(item)));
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
  const n$1 = null;
  const RESPONSIVE_MAP = [
    // level 0
    [
      // 1,  1,  2,  2,  3,  3,  4,  4,  5,  5,  6,  6,  7,  7,  8,  8
      [113, 113, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 114, 114],
      // 1
      [113, 113, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 114, 114],
      // 1
      [n$1, n$1, 132, 132, 69, 69, 7, 7, 8, 8, 70, 70, 133, 133, n$1, n$1],
      // 2
      [n$1, n$1, 132, 132, 69, 69, 7, 7, 8, 8, 70, 70, 133, 133, n$1, n$1],
      // 2
      [n$1, n$1, 140, 140, 9, 9, 10, 10, 11, 11, 12, 12, 141, 141, n$1, n$1],
      // 3
      [n$1, n$1, 140, 140, 9, 9, 10, 10, 11, 11, 12, 12, 141, 141, n$1, n$1],
      // 3
      [n$1, n$1, 13, 13, 14, 14, 81, 81, 82, 82, 15, 15, 16, 16, n$1, n$1],
      // 4
      [118, 118, 13, 13, 14, 14, 81, 81, 82, 82, 15, 15, 16, 16, 117, 117],
      // 4
      [118, 118, 17, 17, 18, 18, 83, 83, 84, 84, 19, 19, 20, 20, 117, 117],
      // 5
      [n$1, n$1, 17, 17, 18, 18, 83, 83, 84, 84, 19, 19, 20, 20, n$1, n$1],
      // 5
      [n$1, n$1, 142, 142, 21, 21, 22, 22, 23, 23, 24, 24, 143, 143, n$1, n$1],
      // 6
      [n$1, n$1, 142, 142, 21, 21, 22, 22, 23, 23, 24, 24, 143, 143, n$1, n$1],
      // 6
      [n$1, n$1, 134, 134, 71, 71, 25, 25, 26, 26, 72, 72, 135, 135, n$1, n$1],
      // 7
      [n$1, n$1, 134, 134, 71, 71, 25, 25, 26, 26, 72, 72, 135, 135, n$1, n$1],
      // 7
      [115, 115, 27, 27, 28, 28, 29, 29, 30, 30, 31, 31, 32, 32, 116, 116],
      // 8
      [115, 115, 27, 27, 28, 28, 29, 29, 30, 30, 31, 31, 32, 32, 116, 116]
      // 8
    ],
    // level 1
    [
      // 1,  1,  2,  2,  3,  3,  4,  4,  5,  5,  6,  6,  7,  7,  8,  8
      [n$1, n$1, 119, 119, 73, 73, 33, 33, 52, 52, 74, 74, 120, 120, n$1, n$1],
      // 1
      [n$1, n$1, 119, 119, 73, 73, 33, 33, 52, 52, 74, 74, 120, 120, n$1, n$1],
      // 1
      [n$1, n$1, 146, 146, 136, 136, 48, 48, 49, 49, 137, 137, 147, 147, n$1, n$1],
      // 2
      [n$1, n$1, 146, 146, 136, 136, 48, 48, 49, 49, 137, 137, 147, 147, n$1, n$1],
      // 2
      [n$1, n$1, n$1, n$1, 34, 34, 35, 35, 36, 36, 37, 37, n$1, n$1, n$1, n$1],
      // 3
      [n$1, n$1, n$1, n$1, 34, 34, 35, 35, 36, 36, 37, 37, n$1, n$1, n$1, n$1],
      // 3
      [n$1, n$1, 46, 46, 38, 38, 97, 97, 98, 98, 39, 39, 67, 67, n$1, n$1],
      // 4
      [n$1, n$1, 46, 46, 38, 38, 97, 97, 98, 98, 39, 39, 67, 67, n$1, n$1],
      // 4
      [n$1, n$1, 47, 47, 40, 40, 99, 99, 100, 100, 41, 41, 68, 68, n$1, n$1],
      // 5
      [n$1, n$1, 47, 47, 40, 40, 99, 99, 100, 100, 41, 41, 68, 68, n$1, n$1],
      // 5
      [n$1, n$1, n$1, n$1, 42, 42, 43, 43, 44, 44, 45, 45, n$1, n$1, n$1, n$1],
      // 6
      [n$1, n$1, n$1, n$1, 42, 42, 43, 43, 44, 44, 45, 45, n$1, n$1, n$1, n$1],
      // 6
      [n$1, n$1, 148, 148, 138, 138, 50, 50, 51, 51, 139, 139, 149, 149, n$1, n$1],
      // 7
      [n$1, n$1, 148, 148, 138, 138, 50, 50, 51, 51, 139, 139, 149, 149, n$1, n$1],
      // 7
      [n$1, n$1, 121, 121, 75, 75, 53, 53, 54, 54, 76, 76, 122, 122, n$1, n$1],
      // 8
      [n$1, n$1, 121, 121, 75, 75, 53, 53, 54, 54, 76, 76, 122, 122, n$1, n$1]
      // 8
    ],
    // level 2
    [
      // 1,  1,  2,  2,  3,  3,  4,  4,  5,  5,  6,  6,  7,  7,  8,  8
      [n$1, n$1, 156, 156, 101, 101, 85, 85, 86, 86, 102, 102, 157, 157, n$1, n$1],
      // 1
      [n$1, n$1, 156, 156, 101, 101, 85, 85, 86, 86, 102, 102, 157, 157, n$1, n$1],
      // 1
      [n$1, n$1, n$1, n$1, 150, 150, 77, 77, 78, 78, 151, 151, n$1, n$1, n$1, n$1],
      // 2
      [n$1, n$1, n$1, n$1, 150, 150, 77, 77, 78, 78, 151, 151, n$1, n$1, n$1, n$1],
      // 2
      [n$1, n$1, n$1, n$1, 55, 55, 56, 56, 57, 57, 58, 58, n$1, n$1, n$1, n$1],
      // 3
      [n$1, n$1, n$1, n$1, 55, 55, 56, 56, 57, 57, 58, 58, n$1, n$1, n$1, n$1],
      // 3
      [n$1, n$1, 105, 105, 59, 59, 109, 109, 110, 110, 60, 60, 107, 107, n$1, n$1],
      // 4
      [n$1, n$1, 105, 105, 59, 59, 109, 109, 110, 110, 60, 60, 107, 107, n$1, n$1],
      // 4
      [n$1, n$1, 106, 106, 61, 61, 111, 111, 112, 112, 62, 62, 108, 108, n$1, n$1],
      // 5
      [n$1, n$1, 106, 106, 61, 61, 111, 111, 112, 112, 62, 62, 108, 108, n$1, n$1],
      // 5
      [n$1, n$1, n$1, n$1, 63, 63, 64, 64, 65, 65, 66, 66, n$1, n$1, n$1, n$1],
      // 6
      [n$1, n$1, n$1, n$1, 63, 63, 64, 64, 65, 65, 66, 66, n$1, n$1, n$1, n$1],
      // 6
      [n$1, n$1, n$1, n$1, 152, 152, 79, 79, 80, 80, 153, 153, n$1, n$1, n$1, n$1],
      // 7
      [n$1, n$1, n$1, n$1, 152, 152, 79, 79, 80, 80, 153, 153, n$1, n$1, n$1, n$1],
      // 7
      [n$1, n$1, 155, 155, 103, 103, 87, 87, 88, 88, 104, 104, 154, 154, n$1, n$1],
      // 8
      [n$1, n$1, 155, 155, 103, 103, 87, 87, 88, 88, 104, 104, 154, 154, n$1, n$1]
      // 8
    ],
    // level 3
    [
      // 1,  1,  2,  2,  3,  3,  4,  4,  5,  5,  6,  6,  7,  7,  8,  8
      [n$1, n$1, n$1, n$1, n$1, n$1, 127, 127, 128, 128, n$1, n$1, n$1, n$1, n$1, n$1],
      // 1
      [n$1, n$1, n$1, n$1, n$1, n$1, 127, 127, 128, 128, n$1, n$1, n$1, n$1, n$1, n$1],
      // 1
      [n$1, n$1, n$1, n$1, n$1, n$1, 158, 158, 159, 159, n$1, n$1, n$1, n$1, n$1, n$1],
      // 2
      [n$1, n$1, n$1, n$1, n$1, n$1, 158, 158, 159, 159, n$1, n$1, n$1, n$1, n$1, n$1],
      // 2
      [n$1, n$1, n$1, n$1, n$1, n$1, 89, 89, 90, 90, n$1, n$1, n$1, n$1, n$1, n$1],
      // 3
      [n$1, n$1, n$1, n$1, n$1, n$1, 89, 89, 90, 90, n$1, n$1, n$1, n$1, n$1, n$1],
      // 3
      [n$1, n$1, n$1, n$1, 95, 95, 123, 123, 124, 124, 93, 93, n$1, n$1, n$1, n$1],
      // 4
      [n$1, n$1, n$1, n$1, 95, 95, 123, 123, 124, 124, 93, 93, n$1, n$1, n$1, n$1],
      // 4
      [n$1, n$1, n$1, n$1, 96, 96, 125, 125, 126, 126, 94, 94, n$1, n$1, n$1, n$1],
      // 5
      [n$1, n$1, n$1, n$1, 96, 96, 125, 125, 126, 126, 94, 94, n$1, n$1, n$1, n$1],
      // 5
      [n$1, n$1, n$1, n$1, n$1, n$1, 91, 91, 92, 92, n$1, n$1, n$1, n$1, n$1, n$1],
      // 6
      [n$1, n$1, n$1, n$1, n$1, n$1, 91, 91, 92, 92, n$1, n$1, n$1, n$1, n$1, n$1],
      // 6
      [n$1, n$1, n$1, n$1, n$1, n$1, 160, 160, 161, 161, n$1, n$1, n$1, n$1, n$1, n$1],
      // 7
      [n$1, n$1, n$1, n$1, n$1, n$1, 160, 160, 161, 161, n$1, n$1, n$1, n$1, n$1, n$1],
      // 7
      [n$1, n$1, n$1, n$1, n$1, n$1, 129, 129, 130, 130, n$1, n$1, n$1, n$1, n$1, n$1],
      // 8
      [n$1, n$1, n$1, n$1, n$1, n$1, 129, 129, 130, 130, n$1, n$1, n$1, n$1, n$1, n$1]
      // 8
    ],
    // level 4
    [
      // 1,  1,  2,  2,  3,  3,  4,  4,  5,  5,  6,  6,  7,  7,  8,  8
      [n$1, n$1, n$1, n$1, n$1, n$1, n$1, 144, 144, n$1, n$1, n$1, n$1, n$1, n$1, n$1],
      // 1
      [n$1, n$1, n$1, n$1, n$1, n$1, n$1, 144, 144, n$1, n$1, n$1, n$1, n$1, n$1, n$1],
      // 1
      [n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1],
      // 2
      [n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1],
      // 2
      [n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1],
      // 3
      [n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1],
      // 3
      [n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1],
      // 4
      [n$1, n$1, n$1, n$1, n$1, n$1, n$1, 131, 131, n$1, n$1, n$1, n$1, n$1, n$1, n$1],
      // 4
      [n$1, n$1, n$1, n$1, n$1, n$1, n$1, 131, 131, n$1, n$1, n$1, n$1, n$1, n$1, n$1],
      // 5
      [n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1],
      // 5
      [n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1],
      // 6
      [n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1],
      // 6
      [n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1],
      // 7
      [n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1, n$1],
      // 7
      [n$1, n$1, n$1, n$1, n$1, n$1, n$1, 145, 145, n$1, n$1, n$1, n$1, n$1, n$1, n$1],
      // 8
      [n$1, n$1, n$1, n$1, n$1, n$1, n$1, 145, 145, n$1, n$1, n$1, n$1, n$1, n$1, n$1]
      // 8
    ]
  ];
  var e$1, t$1 = "undefined" != typeof window ? window : void 0, i$1 = "undefined" != typeof globalThis ? globalThis : t$1, r$1 = Array.prototype, n = r$1.forEach, s$1 = r$1.indexOf, o = null == i$1 ? void 0 : i$1.navigator, a$1 = null == i$1 ? void 0 : i$1.document, l = null == i$1 ? void 0 : i$1.location, u = null == i$1 ? void 0 : i$1.fetch, c = null != i$1 && i$1.XMLHttpRequest && "withCredentials" in new i$1.XMLHttpRequest() ? i$1.XMLHttpRequest : void 0, d = null == i$1 ? void 0 : i$1.AbortController, h = null == o ? void 0 : o.userAgent, p = null != t$1 ? t$1 : {}, _ = { DEBUG: false, LIB_VERSION: "1.234.1" }, v = "$copy_autocapture", g2 = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"];
  !function(e2) {
    e2.GZipJS = "gzip-js", e2.Base64 = "base64";
  }(e$1 || (e$1 = {}));
  var f = ["fatal", "error", "warning", "log", "info", "debug"];
  function m(e2, t2) {
    return -1 !== e2.indexOf(t2);
  }
  var y = function(e2) {
    return e2.trim();
  }, b = function(e2) {
    return e2.replace(/^\$/, "");
  };
  var w = Array.isArray, S = Object.prototype, k = S.hasOwnProperty, E = S.toString, x = w || function(e2) {
    return "[object Array]" === E.call(e2);
  }, I = (e2) => "function" == typeof e2, C = (e2) => e2 === Object(e2) && !x(e2), P = (e2) => {
    if (C(e2)) {
      for (var t2 in e2) if (k.call(e2, t2)) return false;
      return true;
    }
    return false;
  }, F = (e2) => void 0 === e2, T = (e2) => "[object String]" == E.call(e2), R = (e2) => T(e2) && 0 === e2.trim().length, $ = (e2) => null === e2, O = (e2) => F(e2) || $(e2), M = (e2) => "[object Number]" == E.call(e2), A = (e2) => "[object Boolean]" === E.call(e2), L = (e2) => e2 instanceof FormData, D = (e2) => m(g2, e2), q = (e2) => {
    var i2 = { _log: function(i3) {
      if (t$1 && (_.DEBUG || p.POSTHOG_DEBUG) && !F(t$1.console) && t$1.console) {
        for (var r2 = ("__rrweb_original__" in t$1.console[i3]) ? t$1.console[i3].__rrweb_original__ : t$1.console[i3], n2 = arguments.length, s2 = new Array(n2 > 1 ? n2 - 1 : 0), o2 = 1; o2 < n2; o2++) s2[o2 - 1] = arguments[o2];
        r2(e2, ...s2);
      }
    }, info: function() {
      for (var e3 = arguments.length, t2 = new Array(e3), r2 = 0; r2 < e3; r2++) t2[r2] = arguments[r2];
      i2._log("log", ...t2);
    }, warn: function() {
      for (var e3 = arguments.length, t2 = new Array(e3), r2 = 0; r2 < e3; r2++) t2[r2] = arguments[r2];
      i2._log("warn", ...t2);
    }, error: function() {
      for (var e3 = arguments.length, t2 = new Array(e3), r2 = 0; r2 < e3; r2++) t2[r2] = arguments[r2];
      i2._log("error", ...t2);
    }, critical: function() {
      for (var t2 = arguments.length, i3 = new Array(t2), r2 = 0; r2 < t2; r2++) i3[r2] = arguments[r2];
      console.error(e2, ...i3);
    }, uninitializedWarning: (e3) => {
      i2.error("You must initialize PostHog before calling ".concat(e3));
    }, createLogger: (t2) => q("".concat(e2, " ").concat(t2)) };
    return i2;
  }, N = q("[PostHog.js]"), B = N.createLogger, H = B("[ExternalScriptsLoader]"), j = (e2, t2, i2) => {
    if (e2.config.disable_external_dependency_loading) return H.warn("".concat(t2, " was requested but loading of external scripts is disabled.")), i2("Loading of external scripts is disabled");
    var r2 = null == a$1 ? void 0 : a$1.querySelectorAll("script");
    if (r2) {
      for (var n2 = 0; n2 < r2.length; n2++) if (r2[n2].src === t2) return i2();
    }
    var s2 = () => {
      if (!a$1) return i2("document not found");
      var r3 = a$1.createElement("script");
      if (r3.type = "text/javascript", r3.crossOrigin = "anonymous", r3.src = t2, r3.onload = (e3) => i2(void 0, e3), r3.onerror = (e3) => i2(e3), e2.config.prepare_external_dependency_script && (r3 = e2.config.prepare_external_dependency_script(r3)), !r3) return i2("prepare_external_dependency_script returned null");
      var n3, s3 = a$1.querySelectorAll("body > script");
      s3.length > 0 ? null === (n3 = s3[0].parentNode) || void 0 === n3 || n3.insertBefore(r3, s3[0]) : a$1.body.appendChild(r3);
    };
    null != a$1 && a$1.body ? s2() : null == a$1 || a$1.addEventListener("DOMContentLoaded", s2);
  };
  function U(e2, t2) {
    var i2 = Object.keys(e2);
    if (Object.getOwnPropertySymbols) {
      var r2 = Object.getOwnPropertySymbols(e2);
      t2 && (r2 = r2.filter(function(t3) {
        return Object.getOwnPropertyDescriptor(e2, t3).enumerable;
      })), i2.push.apply(i2, r2);
    }
    return i2;
  }
  function z(e2) {
    for (var t2 = 1; t2 < arguments.length; t2++) {
      var i2 = null != arguments[t2] ? arguments[t2] : {};
      t2 % 2 ? U(Object(i2), true).forEach(function(t3) {
        W(e2, t3, i2[t3]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e2, Object.getOwnPropertyDescriptors(i2)) : U(Object(i2)).forEach(function(t3) {
        Object.defineProperty(e2, t3, Object.getOwnPropertyDescriptor(i2, t3));
      });
    }
    return e2;
  }
  function W(e2, t2, i2) {
    return t2 in e2 ? Object.defineProperty(e2, t2, { value: i2, enumerable: true, configurable: true, writable: true }) : e2[t2] = i2, e2;
  }
  function V(e2, t2) {
    if (null == e2) return {};
    var i2, r2, n2 = function(e3, t3) {
      if (null == e3) return {};
      var i3, r3, n3 = {}, s3 = Object.keys(e3);
      for (r3 = 0; r3 < s3.length; r3++) i3 = s3[r3], t3.indexOf(i3) >= 0 || (n3[i3] = e3[i3]);
      return n3;
    }(e2, t2);
    if (Object.getOwnPropertySymbols) {
      var s2 = Object.getOwnPropertySymbols(e2);
      for (r2 = 0; r2 < s2.length; r2++) i2 = s2[r2], t2.indexOf(i2) >= 0 || Object.prototype.propertyIsEnumerable.call(e2, i2) && (n2[i2] = e2[i2]);
    }
    return n2;
  }
  p.__PosthogExtensions__ = p.__PosthogExtensions__ || {}, p.__PosthogExtensions__.loadExternalDependency = (e2, t2, i2) => {
    var r2 = "/static/".concat(t2, ".js") + "?v=".concat(e2.version);
    if ("remote-config" === t2 && (r2 = "/array/".concat(e2.config.token, "/config.js")), "toolbar" === t2) {
      var n2 = 3e5, s2 = Math.floor(Date.now() / n2) * n2;
      r2 = "".concat(r2, "&t=").concat(s2);
    }
    var o2 = e2.requestRouter.endpointFor("assets", r2);
    j(e2, o2, i2);
  }, p.__PosthogExtensions__.loadSiteApp = (e2, t2, i2) => {
    var r2 = e2.requestRouter.endpointFor("api", t2);
    j(e2, r2, i2);
  };
  var G = {};
  function J(e2, t2, i2) {
    if (x(e2)) {
      if (n && e2.forEach === n) e2.forEach(t2, i2);
      else if ("length" in e2 && e2.length === +e2.length) {
        for (var r2 = 0, s2 = e2.length; r2 < s2; r2++) if (r2 in e2 && t2.call(i2, e2[r2], r2) === G) return;
      }
    }
  }
  function Y(e2, t2, i2) {
    if (!O(e2)) {
      if (x(e2)) return J(e2, t2, i2);
      if (L(e2)) {
        for (var r2 of e2.entries()) if (t2.call(i2, r2[1], r2[0]) === G) return;
      } else for (var n2 in e2) if (k.call(e2, n2) && t2.call(i2, e2[n2], n2) === G) return;
    }
  }
  var K = function(e2) {
    for (var t2 = arguments.length, i2 = new Array(t2 > 1 ? t2 - 1 : 0), r2 = 1; r2 < t2; r2++) i2[r2 - 1] = arguments[r2];
    return J(i2, function(t3) {
      for (var i3 in t3) void 0 !== t3[i3] && (e2[i3] = t3[i3]);
    }), e2;
  }, X = function(e2) {
    for (var t2 = arguments.length, i2 = new Array(t2 > 1 ? t2 - 1 : 0), r2 = 1; r2 < t2; r2++) i2[r2 - 1] = arguments[r2];
    return J(i2, function(t3) {
      J(t3, function(t4) {
        e2.push(t4);
      });
    }), e2;
  };
  function Q(e2) {
    for (var t2 = Object.keys(e2), i2 = t2.length, r2 = new Array(i2); i2--; ) r2[i2] = [t2[i2], e2[t2[i2]]];
    return r2;
  }
  var Z = function(e2) {
    try {
      return e2();
    } catch (e3) {
      return;
    }
  }, ee = function(e2) {
    return function() {
      try {
        for (var t2 = arguments.length, i2 = new Array(t2), r2 = 0; r2 < t2; r2++) i2[r2] = arguments[r2];
        return e2.apply(this, i2);
      } catch (e3) {
        N.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), N.critical(e3);
      }
    };
  }, te = function(e2) {
    var t2 = {};
    return Y(e2, function(e3, i2) {
      T(e3) && e3.length > 0 && (t2[i2] = e3);
    }), t2;
  };
  function ie(e2, t2) {
    return i2 = e2, r2 = (e3) => T(e3) && !$(t2) ? e3.slice(0, t2) : e3, n2 = /* @__PURE__ */ new Set(), function e3(t3, i3) {
      return t3 !== Object(t3) ? r2 ? r2(t3, i3) : t3 : n2.has(t3) ? void 0 : (n2.add(t3), x(t3) ? (s2 = [], J(t3, (t4) => {
        s2.push(e3(t4));
      })) : (s2 = {}, Y(t3, (t4, i4) => {
        n2.has(t4) || (s2[i4] = e3(t4, i4));
      })), s2);
      var s2;
    }(i2);
    var i2, r2, n2;
  }
  var re = ["herokuapp.com", "vercel.app", "netlify.app"];
  function ne(e2) {
    var t2 = null == e2 ? void 0 : e2.hostname;
    if (!T(t2)) return false;
    var i2 = t2.split(".").slice(-2).join(".");
    for (var r2 of re) if (i2 === r2) return false;
    return true;
  }
  function se(e2, t2) {
    for (var i2 = 0; i2 < e2.length; i2++) if (t2(e2[i2])) return e2[i2];
  }
  function oe(e2, t2, i2, r2) {
    var { capture: n2 = false, passive: s2 = true } = null != r2 ? r2 : {};
    null == e2 || e2.addEventListener(t2, i2, { capture: n2, passive: s2 });
  }
  var ae = "$people_distinct_id", le = "__alias", ue = "__timers", ce = "$autocapture_disabled_server_side", de = "$heatmaps_enabled_server_side", he = "$exception_capture_enabled_server_side", pe = "$web_vitals_enabled_server_side", _e = "$dead_clicks_enabled_server_side", ve = "$web_vitals_allowed_metrics", ge = "$session_recording_enabled_server_side", fe = "$console_log_recording_enabled_server_side", me = "$session_recording_network_payload_capture", ye = "$session_recording_masking", be = "$session_recording_canvas_recording", we = "$replay_sample_rate", Se = "$replay_minimum_duration", ke = "$replay_script_config", Ee = "$sesid", xe = "$session_is_sampled", Ie = "$session_recording_url_trigger_activated_session", Ce = "$session_recording_event_trigger_activated_session", Pe = "$enabled_feature_flags", Fe = "$early_access_features", Te = "$feature_flag_details", Re = "$stored_person_properties", $e = "$stored_group_properties", Oe = "$surveys", Me = "$surveys_activated", Ae = "$flag_call_reported", Le = "$user_state", De = "$client_session_props", qe = "$capture_rate_limit", Ne = "$initial_campaign_params", Be = "$initial_referrer_info", He = "$initial_person_info", je = "$epp", Ue = "__POSTHOG_TOOLBAR__", ze = "$posthog_cookieless", We = [ae, le, "__cmpns", ue, ge, de, Ee, Pe, Le, Fe, Te, $e, Re, Oe, Ae, De, qe, Ne, Be, je];
  function Ve(e2) {
    var t2;
    return e2 instanceof Element && (e2.id === Ue || !(null === (t2 = e2.closest) || void 0 === t2 || !t2.call(e2, ".toolbar-global-fade-container")));
  }
  function Ge(e2) {
    return !!e2 && 1 === e2.nodeType;
  }
  function Je(e2, t2) {
    return !!e2 && !!e2.tagName && e2.tagName.toLowerCase() === t2.toLowerCase();
  }
  function Ye(e2) {
    return !!e2 && 3 === e2.nodeType;
  }
  function Ke(e2) {
    return !!e2 && 11 === e2.nodeType;
  }
  function Xe(e2) {
    return e2 ? y(e2).split(/\s+/) : [];
  }
  function Qe(e2) {
    var i2 = null == t$1 ? void 0 : t$1.location.href;
    return !!(i2 && e2 && e2.some((e3) => i2.match(e3)));
  }
  function Ze(e2) {
    var t2 = "";
    switch (typeof e2.className) {
      case "string":
        t2 = e2.className;
        break;
      case "object":
        t2 = (e2.className && "baseVal" in e2.className ? e2.className.baseVal : null) || e2.getAttribute("class") || "";
        break;
      default:
        t2 = "";
    }
    return Xe(t2);
  }
  function et(e2) {
    return O(e2) ? null : y(e2).split(/(\s+)/).filter((e3) => _t(e3)).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255);
  }
  function tt(e2) {
    var t2 = "";
    return ot(e2) && !at(e2) && e2.childNodes && e2.childNodes.length && Y(e2.childNodes, function(e3) {
      var i2;
      Ye(e3) && e3.textContent && (t2 += null !== (i2 = et(e3.textContent)) && void 0 !== i2 ? i2 : "");
    }), y(t2);
  }
  function it(e2) {
    return F(e2.target) ? e2.srcElement || null : null !== (t2 = e2.target) && void 0 !== t2 && t2.shadowRoot ? e2.composedPath()[0] || null : e2.target || null;
    var t2;
  }
  var rt = ["a", "button", "form", "input", "select", "textarea", "label"];
  function nt(e2) {
    var t2 = e2.parentNode;
    return !(!t2 || !Ge(t2)) && t2;
  }
  function st(e2, i2) {
    var r2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0, n2 = arguments.length > 3 ? arguments[3] : void 0, s2 = arguments.length > 4 ? arguments[4] : void 0;
    if (!t$1 || !e2 || Je(e2, "html") || !Ge(e2)) return false;
    if (null != r2 && r2.url_allowlist && !Qe(r2.url_allowlist)) return false;
    if (null != r2 && r2.url_ignorelist && Qe(r2.url_ignorelist)) return false;
    if (null != r2 && r2.dom_event_allowlist) {
      var o2 = r2.dom_event_allowlist;
      if (o2 && !o2.some((e3) => i2.type === e3)) return false;
    }
    for (var a2 = false, l2 = [e2], u2 = true, c2 = e2; c2.parentNode && !Je(c2, "body"); ) if (Ke(c2.parentNode)) l2.push(c2.parentNode.host), c2 = c2.parentNode.host;
    else {
      if (!(u2 = nt(c2))) break;
      if (n2 || rt.indexOf(u2.tagName.toLowerCase()) > -1) a2 = true;
      else {
        var d2 = t$1.getComputedStyle(u2);
        d2 && "pointer" === d2.getPropertyValue("cursor") && (a2 = true);
      }
      l2.push(u2), c2 = u2;
    }
    if (!function(e3, t2) {
      var i3 = null == t2 ? void 0 : t2.element_allowlist;
      if (F(i3)) return true;
      var r3 = function(e4) {
        if (i3.some((t3) => e4.tagName.toLowerCase() === t3)) return { v: true };
      };
      for (var n3 of e3) {
        var s3 = r3(n3);
        if ("object" == typeof s3) return s3.v;
      }
      return false;
    }(l2, r2)) return false;
    if (!function(e3, t2) {
      var i3 = null == t2 ? void 0 : t2.css_selector_allowlist;
      if (F(i3)) return true;
      var r3 = function(e4) {
        if (i3.some((t3) => e4.matches(t3))) return { v: true };
      };
      for (var n3 of e3) {
        var s3 = r3(n3);
        if ("object" == typeof s3) return s3.v;
      }
      return false;
    }(l2, r2)) return false;
    var h2 = t$1.getComputedStyle(e2);
    if (h2 && "pointer" === h2.getPropertyValue("cursor") && "click" === i2.type) return true;
    var p2 = e2.tagName.toLowerCase();
    switch (p2) {
      case "html":
        return false;
      case "form":
        return (s2 || ["submit"]).indexOf(i2.type) >= 0;
      case "input":
      case "select":
      case "textarea":
        return (s2 || ["change", "click"]).indexOf(i2.type) >= 0;
      default:
        return a2 ? (s2 || ["click"]).indexOf(i2.type) >= 0 : (s2 || ["click"]).indexOf(i2.type) >= 0 && (rt.indexOf(p2) > -1 || "true" === e2.getAttribute("contenteditable"));
    }
  }
  function ot(e2) {
    for (var t2 = e2; t2.parentNode && !Je(t2, "body"); t2 = t2.parentNode) {
      var i2 = Ze(t2);
      if (m(i2, "ph-sensitive") || m(i2, "ph-no-capture")) return false;
    }
    if (m(Ze(e2), "ph-include")) return true;
    var r2 = e2.type || "";
    if (T(r2)) switch (r2.toLowerCase()) {
      case "hidden":
      case "password":
        return false;
    }
    var n2 = e2.name || e2.id || "";
    if (T(n2)) {
      if (/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(n2.replace(/[^a-zA-Z0-9]/g, ""))) return false;
    }
    return true;
  }
  function at(e2) {
    return !!(Je(e2, "input") && !["button", "checkbox", "submit", "reset"].includes(e2.type) || Je(e2, "select") || Je(e2, "textarea") || "true" === e2.getAttribute("contenteditable"));
  }
  var lt = "(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11})", ut = new RegExp("^(?:".concat(lt, ")$")), ct = new RegExp(lt), dt = "\\d{3}-?\\d{2}-?\\d{4}", ht = new RegExp("^(".concat(dt, ")$")), pt = new RegExp("(".concat(dt, ")"));
  function _t(e2) {
    var t2 = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
    if (O(e2)) return false;
    if (T(e2)) {
      if (e2 = y(e2), (t2 ? ut : ct).test((e2 || "").replace(/[- ]/g, ""))) return false;
      if ((t2 ? ht : pt).test(e2)) return false;
    }
    return true;
  }
  function vt(e2) {
    var t2 = tt(e2);
    return _t(t2 = "".concat(t2, " ").concat(gt(e2)).trim()) ? t2 : "";
  }
  function gt(e2) {
    var t2 = "";
    return e2 && e2.childNodes && e2.childNodes.length && Y(e2.childNodes, function(e3) {
      var i2;
      if (e3 && "span" === (null === (i2 = e3.tagName) || void 0 === i2 ? void 0 : i2.toLowerCase())) try {
        var r2 = tt(e3);
        t2 = "".concat(t2, " ").concat(r2).trim(), e3.childNodes && e3.childNodes.length && (t2 = "".concat(t2, " ").concat(gt(e3)).trim());
      } catch (e4) {
        N.error("[AutoCapture]", e4);
      }
    }), t2;
  }
  function ft(e2) {
    return function(e3) {
      var t2 = e3.map((e4) => {
        var t3, i2, r2 = "";
        if (e4.tag_name && (r2 += e4.tag_name), e4.attr_class) for (var n2 of (e4.attr_class.sort(), e4.attr_class)) r2 += ".".concat(n2.replace(/"/g, ""));
        var s2 = z(z(z(z({}, e4.text ? { text: e4.text } : {}), {}, { "nth-child": null !== (t3 = e4.nth_child) && void 0 !== t3 ? t3 : 0, "nth-of-type": null !== (i2 = e4.nth_of_type) && void 0 !== i2 ? i2 : 0 }, e4.href ? { href: e4.href } : {}), e4.attr_id ? { attr_id: e4.attr_id } : {}), e4.attributes), o2 = {};
        return Q(s2).sort((e5, t4) => {
          var [i3] = e5, [r3] = t4;
          return i3.localeCompare(r3);
        }).forEach((e5) => {
          var [t4, i3] = e5;
          return o2[mt(t4.toString())] = mt(i3.toString());
        }), r2 += ":", r2 += Q(s2).map((e5) => {
          var [t4, i3] = e5;
          return "".concat(t4, '="').concat(i3, '"');
        }).join("");
      });
      return t2.join(";");
    }(function(e3) {
      return e3.map((e4) => {
        var t2, i2, r2 = { text: null === (t2 = e4.$el_text) || void 0 === t2 ? void 0 : t2.slice(0, 400), tag_name: e4.tag_name, href: null === (i2 = e4.attr__href) || void 0 === i2 ? void 0 : i2.slice(0, 2048), attr_class: yt(e4), attr_id: e4.attr__id, nth_child: e4.nth_child, nth_of_type: e4.nth_of_type, attributes: {} };
        return Q(e4).filter((e5) => {
          var [t3] = e5;
          return 0 === t3.indexOf("attr__");
        }).forEach((e5) => {
          var [t3, i3] = e5;
          return r2.attributes[t3] = i3;
        }), r2;
      });
    }(e2));
  }
  function mt(e2) {
    return e2.replace(/"|\\"/g, '\\"');
  }
  function yt(e2) {
    var t2 = e2.attr__class;
    return t2 ? x(t2) ? t2 : Xe(t2) : void 0;
  }
  class bt {
    constructor() {
      this.clicks = [];
    }
    isRageClick(e2, t2, i2) {
      var r2 = this.clicks[this.clicks.length - 1];
      if (r2 && Math.abs(e2 - r2.x) + Math.abs(t2 - r2.y) < 30 && i2 - r2.timestamp < 1e3) {
        if (this.clicks.push({ x: e2, y: t2, timestamp: i2 }), 3 === this.clicks.length) return true;
      } else this.clicks = [{ x: e2, y: t2, timestamp: i2 }];
      return false;
    }
  }
  var wt = ["localhost", "127.0.0.1"], St = (e2) => {
    var t2 = null == a$1 ? void 0 : a$1.createElement("a");
    return F(t2) ? null : (t2.href = e2, t2);
  }, kt = function(e2) {
    var t2, i2, r2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&", n2 = [];
    return Y(e2, function(e3, r3) {
      F(e3) || F(r3) || "undefined" === r3 || (t2 = encodeURIComponent(((e4) => e4 instanceof File)(e3) ? e3.name : e3.toString()), i2 = encodeURIComponent(r3), n2[n2.length] = i2 + "=" + t2);
    }), n2.join(r2);
  }, Et = function(e2, t2) {
    for (var i2, r2 = ((e2.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&"), n2 = 0; n2 < r2.length; n2++) {
      var s2 = r2[n2].split("=");
      if (s2[0] === t2) {
        i2 = s2;
        break;
      }
    }
    if (!x(i2) || i2.length < 2) return "";
    var o2 = i2[1];
    try {
      o2 = decodeURIComponent(o2);
    } catch (e3) {
      N.error("Skipping decoding for malformed query param: " + o2);
    }
    return o2.replace(/\+/g, " ");
  }, xt = function(e2, t2, i2) {
    if (!e2 || !t2 || !t2.length) return e2;
    for (var r2 = e2.split("#"), n2 = r2[0] || "", s2 = r2[1], o2 = n2.split("?"), a2 = o2[1], l2 = o2[0], u2 = (a2 || "").split("&"), c2 = [], d2 = 0; d2 < u2.length; d2++) {
      var h2 = u2[d2].split("=");
      x(h2) && (t2.includes(h2[0]) ? c2.push(h2[0] + "=" + i2) : c2.push(u2[d2]));
    }
    var p2 = l2;
    return null != a2 && (p2 += "?" + c2.join("&")), null != s2 && (p2 += "#" + s2), p2;
  }, It = function(e2, t2) {
    var i2 = e2.match(new RegExp(t2 + "=([^&]*)"));
    return i2 ? i2[1] : null;
  }, Ct = B("[AutoCapture]");
  function Pt(e2, t2) {
    return t2.length > e2 ? t2.slice(0, e2) + "..." : t2;
  }
  function Ft(e2) {
    if (e2.previousElementSibling) return e2.previousElementSibling;
    var t2 = e2;
    do {
      t2 = t2.previousSibling;
    } while (t2 && !Ge(t2));
    return t2;
  }
  function Tt(e2, t2, i2, r2) {
    var n2 = e2.tagName.toLowerCase(), s2 = { tag_name: n2 };
    rt.indexOf(n2) > -1 && !i2 && ("a" === n2.toLowerCase() || "button" === n2.toLowerCase() ? s2.$el_text = Pt(1024, vt(e2)) : s2.$el_text = Pt(1024, tt(e2)));
    var o2 = Ze(e2);
    o2.length > 0 && (s2.classes = o2.filter(function(e3) {
      return "" !== e3;
    })), Y(e2.attributes, function(i3) {
      var n3;
      if ((!at(e2) || -1 !== ["name", "id", "class", "aria-label"].indexOf(i3.name)) && ((null == r2 || !r2.includes(i3.name)) && !t2 && _t(i3.value) && (n3 = i3.name, !T(n3) || "_ngcontent" !== n3.substring(0, 10) && "_nghost" !== n3.substring(0, 7)))) {
        var o3 = i3.value;
        "class" === i3.name && (o3 = Xe(o3).join(" ")), s2["attr__" + i3.name] = Pt(1024, o3);
      }
    });
    for (var a2 = 1, l2 = 1, u2 = e2; u2 = Ft(u2); ) a2++, u2.tagName === e2.tagName && l2++;
    return s2.nth_child = a2, s2.nth_of_type = l2, s2;
  }
  function Rt(e2, i2) {
    for (var r2, n2, { e: s2, maskAllElementAttributes: o2, maskAllText: a2, elementAttributeIgnoreList: l2, elementsChainAsString: u2 } = i2, c2 = [e2], d2 = e2; d2.parentNode && !Je(d2, "body"); ) Ke(d2.parentNode) ? (c2.push(d2.parentNode.host), d2 = d2.parentNode.host) : (c2.push(d2.parentNode), d2 = d2.parentNode);
    var h2, p2 = [], _2 = {}, v2 = false, g3 = false;
    if (Y(c2, (e3) => {
      var t2 = ot(e3);
      "a" === e3.tagName.toLowerCase() && (v2 = e3.getAttribute("href"), v2 = t2 && v2 && _t(v2) && v2), m(Ze(e3), "ph-no-capture") && (g3 = true), p2.push(Tt(e3, o2, a2, l2));
      var i3 = function(e4) {
        if (!ot(e4)) return {};
        var t3 = {};
        return Y(e4.attributes, function(e5) {
          if (e5.name && 0 === e5.name.indexOf("data-ph-capture-attribute")) {
            var i4 = e5.name.replace("data-ph-capture-attribute-", ""), r3 = e5.value;
            i4 && r3 && _t(r3) && (t3[i4] = r3);
          }
        }), t3;
      }(e3);
      K(_2, i3);
    }), g3) return { props: {}, explicitNoCapture: g3 };
    if (a2 || ("a" === e2.tagName.toLowerCase() || "button" === e2.tagName.toLowerCase() ? p2[0].$el_text = vt(e2) : p2[0].$el_text = tt(e2)), v2) {
      var f2, y2;
      p2[0].attr__href = v2;
      var b2 = null === (f2 = St(v2)) || void 0 === f2 ? void 0 : f2.host, w2 = null == t$1 || null === (y2 = t$1.location) || void 0 === y2 ? void 0 : y2.host;
      b2 && w2 && b2 !== w2 && (h2 = v2);
    }
    return { props: K({ $event_type: s2.type, $ce_version: 1 }, u2 ? {} : { $elements: p2 }, { $elements_chain: ft(p2) }, null !== (r2 = p2[0]) && void 0 !== r2 && r2.$el_text ? { $el_text: null === (n2 = p2[0]) || void 0 === n2 ? void 0 : n2.$el_text } : {}, h2 && "click" === s2.type ? { $external_click_url: h2 } : {}, _2) };
  }
  class $t {
    constructor(e2) {
      W(this, "_initialized", false), W(this, "_isDisabledServerSide", null), W(this, "rageclicks", new bt()), W(this, "_elementsChainAsString", false), this.instance = e2, this._elementSelectors = null;
    }
    get config() {
      var e2, t2, i2 = C(this.instance.config.autocapture) ? this.instance.config.autocapture : {};
      return i2.url_allowlist = null === (e2 = i2.url_allowlist) || void 0 === e2 ? void 0 : e2.map((e3) => new RegExp(e3)), i2.url_ignorelist = null === (t2 = i2.url_ignorelist) || void 0 === t2 ? void 0 : t2.map((e3) => new RegExp(e3)), i2;
    }
    _addDomEventHandlers() {
      if (this.isBrowserSupported()) {
        if (t$1 && a$1) {
          var e2 = (e3) => {
            e3 = e3 || (null == t$1 ? void 0 : t$1.event);
            try {
              this._captureEvent(e3);
            } catch (e4) {
              Ct.error("Failed to capture event", e4);
            }
          };
          if (oe(a$1, "submit", e2, { capture: true }), oe(a$1, "change", e2, { capture: true }), oe(a$1, "click", e2, { capture: true }), this.config.capture_copied_text) {
            var i2 = (e3) => {
              e3 = e3 || (null == t$1 ? void 0 : t$1.event), this._captureEvent(e3, v);
            };
            oe(a$1, "copy", i2, { capture: true }), oe(a$1, "cut", i2, { capture: true });
          }
        }
      } else Ct.info("Disabling Automatic Event Collection because this browser is not supported");
    }
    startIfEnabled() {
      this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = true);
    }
    onRemoteConfig(e2) {
      e2.elementsChainAsString && (this._elementsChainAsString = e2.elementsChainAsString), this.instance.persistence && this.instance.persistence.register({ [ce]: !!e2.autocapture_opt_out }), this._isDisabledServerSide = !!e2.autocapture_opt_out, this.startIfEnabled();
    }
    setElementSelectors(e2) {
      this._elementSelectors = e2;
    }
    getElementSelectors(e2) {
      var t2, i2 = [];
      return null === (t2 = this._elementSelectors) || void 0 === t2 || t2.forEach((t3) => {
        var r2 = null == a$1 ? void 0 : a$1.querySelectorAll(t3);
        null == r2 || r2.forEach((r3) => {
          e2 === r3 && i2.push(t3);
        });
      }), i2;
    }
    get isEnabled() {
      var e2, t2, i2 = null === (e2 = this.instance.persistence) || void 0 === e2 ? void 0 : e2.props[ce], r2 = this._isDisabledServerSide;
      if ($(r2) && !A(i2) && !this.instance.config.advanced_disable_decide) return false;
      var n2 = null !== (t2 = this._isDisabledServerSide) && void 0 !== t2 ? t2 : !!i2;
      return !!this.instance.config.autocapture && !n2;
    }
    _captureEvent(e2) {
      var i2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture";
      if (this.isEnabled) {
        var r2, n2 = it(e2);
        if (Ye(n2) && (n2 = n2.parentNode || null), "$autocapture" === i2 && "click" === e2.type && e2 instanceof MouseEvent) this.instance.config.rageclick && null !== (r2 = this.rageclicks) && void 0 !== r2 && r2.isRageClick(e2.clientX, e2.clientY, (/* @__PURE__ */ new Date()).getTime()) && this._captureEvent(e2, "$rageclick");
        var s2 = i2 === v;
        if (n2 && st(n2, e2, this.config, s2, s2 ? ["copy", "cut"] : void 0)) {
          var { props: o2, explicitNoCapture: a2 } = Rt(n2, { e: e2, maskAllElementAttributes: this.instance.config.mask_all_element_attributes, maskAllText: this.instance.config.mask_all_text, elementAttributeIgnoreList: this.config.element_attribute_ignorelist, elementsChainAsString: this._elementsChainAsString });
          if (a2) return false;
          var l2 = this.getElementSelectors(n2);
          if (l2 && l2.length > 0 && (o2.$element_selectors = l2), i2 === v) {
            var u2, c2 = et(null == t$1 || null === (u2 = t$1.getSelection()) || void 0 === u2 ? void 0 : u2.toString()), d2 = e2.type || "clipboard";
            if (!c2) return false;
            o2.$selected_content = c2, o2.$copy_type = d2;
          }
          return this.instance.capture(i2, o2), true;
        }
      }
    }
    isBrowserSupported() {
      return I(null == a$1 ? void 0 : a$1.querySelectorAll);
    }
  }
  Math.trunc || (Math.trunc = function(e2) {
    return e2 < 0 ? Math.ceil(e2) : Math.floor(e2);
  }), Number.isInteger || (Number.isInteger = function(e2) {
    return M(e2) && isFinite(e2) && Math.floor(e2) === e2;
  });
  var Ot = "0123456789abcdef";
  class Mt {
    constructor(e2) {
      if (this.bytes = e2, 16 !== e2.length) throw new TypeError("not 128-bit length");
    }
    static fromFieldsV7(e2, t2, i2, r2) {
      if (!Number.isInteger(e2) || !Number.isInteger(t2) || !Number.isInteger(i2) || !Number.isInteger(r2) || e2 < 0 || t2 < 0 || i2 < 0 || r2 < 0 || e2 > 281474976710655 || t2 > 4095 || i2 > 1073741823 || r2 > 4294967295) throw new RangeError("invalid field value");
      var n2 = new Uint8Array(16);
      return n2[0] = e2 / Math.pow(2, 40), n2[1] = e2 / Math.pow(2, 32), n2[2] = e2 / Math.pow(2, 24), n2[3] = e2 / Math.pow(2, 16), n2[4] = e2 / Math.pow(2, 8), n2[5] = e2, n2[6] = 112 | t2 >>> 8, n2[7] = t2, n2[8] = 128 | i2 >>> 24, n2[9] = i2 >>> 16, n2[10] = i2 >>> 8, n2[11] = i2, n2[12] = r2 >>> 24, n2[13] = r2 >>> 16, n2[14] = r2 >>> 8, n2[15] = r2, new Mt(n2);
    }
    toString() {
      for (var e2 = "", t2 = 0; t2 < this.bytes.length; t2++) e2 = e2 + Ot.charAt(this.bytes[t2] >>> 4) + Ot.charAt(15 & this.bytes[t2]), 3 !== t2 && 5 !== t2 && 7 !== t2 && 9 !== t2 || (e2 += "-");
      if (36 !== e2.length) throw new Error("Invalid UUIDv7 was generated");
      return e2;
    }
    clone() {
      return new Mt(this.bytes.slice(0));
    }
    equals(e2) {
      return 0 === this.compareTo(e2);
    }
    compareTo(e2) {
      for (var t2 = 0; t2 < 16; t2++) {
        var i2 = this.bytes[t2] - e2.bytes[t2];
        if (0 !== i2) return Math.sign(i2);
      }
      return 0;
    }
  }
  class At {
    constructor() {
      W(this, "timestamp", 0), W(this, "counter", 0), W(this, "random", new qt());
    }
    generate() {
      var e2 = this.generateOrAbort();
      if (F(e2)) {
        this.timestamp = 0;
        var t2 = this.generateOrAbort();
        if (F(t2)) throw new Error("Could not generate UUID after timestamp reset");
        return t2;
      }
      return e2;
    }
    generateOrAbort() {
      var e2 = Date.now();
      if (e2 > this.timestamp) this.timestamp = e2, this.resetCounter();
      else {
        if (!(e2 + 1e4 > this.timestamp)) return;
        this.counter++, this.counter > 4398046511103 && (this.timestamp++, this.resetCounter());
      }
      return Mt.fromFieldsV7(this.timestamp, Math.trunc(this.counter / Math.pow(2, 30)), this.counter & Math.pow(2, 30) - 1, this.random.nextUint32());
    }
    resetCounter() {
      this.counter = 1024 * this.random.nextUint32() + (1023 & this.random.nextUint32());
    }
  }
  var Lt, Dt = (e2) => {
    if ("undefined" != typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
    for (var t2 = 0; t2 < e2.length; t2++) e2[t2] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
    return e2;
  };
  t$1 && !F(t$1.crypto) && crypto.getRandomValues && (Dt = (e2) => crypto.getRandomValues(e2));
  class qt {
    constructor() {
      W(this, "buffer", new Uint32Array(8)), W(this, "cursor", 1 / 0);
    }
    nextUint32() {
      return this.cursor >= this.buffer.length && (Dt(this.buffer), this.cursor = 0), this.buffer[this.cursor++];
    }
  }
  var Nt = () => Bt().toString(), Bt = () => (Lt || (Lt = new At())).generate(), Ht = "Thu, 01 Jan 1970 00:00:00 GMT", jt = "";
  var Ut = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
  function zt(e2, t2) {
    if (t2) {
      var i2 = function(e3) {
        var t3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : a$1;
        if (jt) return jt;
        if (!t3) return "";
        if (["localhost", "127.0.0.1"].includes(e3)) return "";
        for (var i3 = e3.split("."), r3 = Math.min(i3.length, 8), n2 = "dmn_chk_" + Nt(), s2 = new RegExp("(^|;)\\s*" + n2 + "=1"); !jt && r3--; ) {
          var o2 = i3.slice(r3).join("."), l2 = n2 + "=1;domain=." + o2;
          t3.cookie = l2, s2.test(t3.cookie) && (t3.cookie = l2 + ";expires=" + Ht, jt = o2);
        }
        return jt;
      }(e2);
      if (!i2) {
        var r2 = ((e3) => {
          var t3 = e3.match(Ut);
          return t3 ? t3[0] : "";
        })(e2);
        r2 !== i2 && N.info("Warning: cookie subdomain discovery mismatch", r2, i2), i2 = r2;
      }
      return i2 ? "; domain=." + i2 : "";
    }
    return "";
  }
  var Wt, Vt = { is_supported: () => !!a$1, error: function(e2) {
    N.error("cookieStore error: " + e2);
  }, get: function(e2) {
    if (a$1) {
      try {
        for (var t2 = e2 + "=", i2 = a$1.cookie.split(";").filter((e3) => e3.length), r2 = 0; r2 < i2.length; r2++) {
          for (var n2 = i2[r2]; " " == n2.charAt(0); ) n2 = n2.substring(1, n2.length);
          if (0 === n2.indexOf(t2)) return decodeURIComponent(n2.substring(t2.length, n2.length));
        }
      } catch (e3) {
      }
      return null;
    }
  }, parse: function(e2) {
    var t2;
    try {
      t2 = JSON.parse(Vt.get(e2)) || {};
    } catch (e3) {
    }
    return t2;
  }, set: function(e2, t2, i2, r2, n2) {
    if (a$1) try {
      var s2 = "", o2 = "", l2 = zt(a$1.location.hostname, r2);
      if (i2) {
        var u2 = /* @__PURE__ */ new Date();
        u2.setTime(u2.getTime() + 24 * i2 * 60 * 60 * 1e3), s2 = "; expires=" + u2.toUTCString();
      }
      n2 && (o2 = "; secure");
      var c2 = e2 + "=" + encodeURIComponent(JSON.stringify(t2)) + s2 + "; SameSite=Lax; path=/" + l2 + o2;
      return c2.length > 3686.4 && N.warn("cookieStore warning: large cookie, len=" + c2.length), a$1.cookie = c2, c2;
    } catch (e3) {
      return;
    }
  }, remove: function(e2, t2) {
    try {
      Vt.set(e2, "", -1, t2);
    } catch (e3) {
      return;
    }
  } }, Gt = null, Jt = { is_supported: function() {
    if (!$(Gt)) return Gt;
    var e2 = true;
    if (F(t$1)) e2 = false;
    else try {
      var i2 = "__mplssupport__";
      Jt.set(i2, "xyz"), '"xyz"' !== Jt.get(i2) && (e2 = false), Jt.remove(i2);
    } catch (t2) {
      e2 = false;
    }
    return e2 || N.error("localStorage unsupported; falling back to cookie store"), Gt = e2, e2;
  }, error: function(e2) {
    N.error("localStorage error: " + e2);
  }, get: function(e2) {
    try {
      return null == t$1 ? void 0 : t$1.localStorage.getItem(e2);
    } catch (e3) {
      Jt.error(e3);
    }
    return null;
  }, parse: function(e2) {
    try {
      return JSON.parse(Jt.get(e2)) || {};
    } catch (e3) {
    }
    return null;
  }, set: function(e2, i2) {
    try {
      null == t$1 || t$1.localStorage.setItem(e2, JSON.stringify(i2));
    } catch (e3) {
      Jt.error(e3);
    }
  }, remove: function(e2) {
    try {
      null == t$1 || t$1.localStorage.removeItem(e2);
    } catch (e3) {
      Jt.error(e3);
    }
  } }, Yt = ["distinct_id", Ee, xe, je, He], Kt = z(z({}, Jt), {}, { parse: function(e2) {
    try {
      var t2 = {};
      try {
        t2 = Vt.parse(e2) || {};
      } catch (e3) {
      }
      var i2 = K(t2, JSON.parse(Jt.get(e2) || "{}"));
      return Jt.set(e2, i2), i2;
    } catch (e3) {
    }
    return null;
  }, set: function(e2, t2, i2, r2, n2, s2) {
    try {
      Jt.set(e2, t2, void 0, void 0, s2);
      var o2 = {};
      Yt.forEach((e3) => {
        t2[e3] && (o2[e3] = t2[e3]);
      }), Object.keys(o2).length && Vt.set(e2, o2, i2, r2, n2, s2);
    } catch (e3) {
      Jt.error(e3);
    }
  }, remove: function(e2, i2) {
    try {
      null == t$1 || t$1.localStorage.removeItem(e2), Vt.remove(e2, i2);
    } catch (e3) {
      Jt.error(e3);
    }
  } }), Xt = {}, Qt = { is_supported: function() {
    return true;
  }, error: function(e2) {
    N.error("memoryStorage error: " + e2);
  }, get: function(e2) {
    return Xt[e2] || null;
  }, parse: function(e2) {
    return Xt[e2] || null;
  }, set: function(e2, t2) {
    Xt[e2] = t2;
  }, remove: function(e2) {
    delete Xt[e2];
  } }, Zt = null, ei = { is_supported: function() {
    if (!$(Zt)) return Zt;
    if (Zt = true, F(t$1)) Zt = false;
    else try {
      var e2 = "__support__";
      ei.set(e2, "xyz"), '"xyz"' !== ei.get(e2) && (Zt = false), ei.remove(e2);
    } catch (e3) {
      Zt = false;
    }
    return Zt;
  }, error: function(e2) {
    N.error("sessionStorage error: ", e2);
  }, get: function(e2) {
    try {
      return null == t$1 ? void 0 : t$1.sessionStorage.getItem(e2);
    } catch (e3) {
      ei.error(e3);
    }
    return null;
  }, parse: function(e2) {
    try {
      return JSON.parse(ei.get(e2)) || null;
    } catch (e3) {
    }
    return null;
  }, set: function(e2, i2) {
    try {
      null == t$1 || t$1.sessionStorage.setItem(e2, JSON.stringify(i2));
    } catch (e3) {
      ei.error(e3);
    }
  }, remove: function(e2) {
    try {
      null == t$1 || t$1.sessionStorage.removeItem(e2);
    } catch (e3) {
      ei.error(e3);
    }
  } };
  !function(e2) {
    e2[e2.PENDING = -1] = "PENDING", e2[e2.DENIED = 0] = "DENIED", e2[e2.GRANTED = 1] = "GRANTED";
  }(Wt || (Wt = {}));
  class ti {
    constructor(e2) {
      this.instance = e2;
    }
    get config() {
      return this.instance.config;
    }
    get consent() {
      return this.getDnt() ? Wt.DENIED : this.storedConsent;
    }
    isOptedOut() {
      return this.consent === Wt.DENIED || this.consent === Wt.PENDING && this.config.opt_out_capturing_by_default;
    }
    isOptedIn() {
      return !this.isOptedOut();
    }
    optInOut(e2) {
      this.storage.set(this.storageKey, e2 ? 1 : 0, this.config.cookie_expiration, this.config.cross_subdomain_cookie, this.config.secure_cookie);
    }
    reset() {
      this.storage.remove(this.storageKey, this.config.cross_subdomain_cookie);
    }
    get storageKey() {
      var { token: e2, opt_out_capturing_cookie_prefix: t2 } = this.instance.config;
      return (t2 || "__ph_opt_in_out_") + e2;
    }
    get storedConsent() {
      var e2 = this.storage.get(this.storageKey);
      return "1" === e2 ? Wt.GRANTED : "0" === e2 ? Wt.DENIED : Wt.PENDING;
    }
    get storage() {
      if (!this._storage) {
        var e2 = this.config.opt_out_capturing_persistence_type;
        this._storage = "localStorage" === e2 ? Jt : Vt;
        var t2 = "localStorage" === e2 ? Vt : Jt;
        t2.get(this.storageKey) && (this._storage.get(this.storageKey) || this.optInOut("1" === t2.get(this.storageKey)), t2.remove(this.storageKey, this.config.cross_subdomain_cookie));
      }
      return this._storage;
    }
    getDnt() {
      return !!this.config.respect_dnt && !!se([null == o ? void 0 : o.doNotTrack, null == o ? void 0 : o.msDoNotTrack, p.doNotTrack], (e2) => m([true, 1, "1", "yes"], e2));
    }
  }
  var ii = B("[Dead Clicks]"), ri = () => true, ni = (e2) => {
    var t2, i2 = !(null === (t2 = e2.instance.persistence) || void 0 === t2 || !t2.get_property(_e)), r2 = e2.instance.config.capture_dead_clicks;
    return A(r2) ? r2 : i2;
  };
  class si {
    get lazyLoadedDeadClicksAutocapture() {
      return this._lazyLoadedDeadClicksAutocapture;
    }
    constructor(e2, t2, i2) {
      this.instance = e2, this.isEnabled = t2, this.onCapture = i2, this.startIfEnabled();
    }
    onRemoteConfig(e2) {
      this.instance.persistence && this.instance.persistence.register({ [_e]: null == e2 ? void 0 : e2.captureDeadClicks }), this.startIfEnabled();
    }
    startIfEnabled() {
      this.isEnabled(this) && this.loadScript(() => {
        this.start();
      });
    }
    loadScript(e2) {
      var t2, i2, r2;
      null !== (t2 = p.__PosthogExtensions__) && void 0 !== t2 && t2.initDeadClicksAutocapture && e2(), null === (i2 = p.__PosthogExtensions__) || void 0 === i2 || null === (r2 = i2.loadExternalDependency) || void 0 === r2 || r2.call(i2, this.instance, "dead-clicks-autocapture", (t3) => {
        t3 ? ii.error("failed to load script", t3) : e2();
      });
    }
    start() {
      var e2;
      if (a$1) {
        if (!this._lazyLoadedDeadClicksAutocapture && null !== (e2 = p.__PosthogExtensions__) && void 0 !== e2 && e2.initDeadClicksAutocapture) {
          var t2 = C(this.instance.config.capture_dead_clicks) ? this.instance.config.capture_dead_clicks : {};
          t2.__onCapture = this.onCapture, this._lazyLoadedDeadClicksAutocapture = p.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, t2), this._lazyLoadedDeadClicksAutocapture.start(a$1), ii.info("starting...");
        }
      } else ii.error("`document` not found. Cannot start.");
    }
    stop() {
      this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, ii.info("stopping..."));
    }
  }
  var oi = B("[ExceptionAutocapture]");
  class ai {
    constructor(e2) {
      var i2;
      W(this, "startCapturing", () => {
        var e3, i3, r2, n2, s2, o2;
        if (t$1 && this.isEnabled) {
          var a2 = null === (e3 = p.__PosthogExtensions__) || void 0 === e3 || null === (i3 = e3.errorWrappingFunctions) || void 0 === i3 ? void 0 : i3.wrapOnError, l2 = null === (r2 = p.__PosthogExtensions__) || void 0 === r2 || null === (n2 = r2.errorWrappingFunctions) || void 0 === n2 ? void 0 : n2.wrapUnhandledRejection, u2 = null === (s2 = p.__PosthogExtensions__) || void 0 === s2 || null === (o2 = s2.errorWrappingFunctions) || void 0 === o2 ? void 0 : o2.wrapConsoleError;
          if (a2 && l2 && u2) try {
            this.unwrapOnError || (this.unwrapOnError = a2(this.captureException.bind(this))), this.unwrapUnhandledRejection || (this.unwrapUnhandledRejection = l2(this.captureException.bind(this))), this.unwrapConsoleError || (this.unwrapConsoleError = u2(this.captureException.bind(this)));
          } catch (e4) {
            oi.error("failed to start", e4), this.stopCapturing();
          }
          else oi.error("failed to load error wrapping functions - cannot start");
        }
      }), this.instance = e2, this.remoteEnabled = !(null === (i2 = this.instance.persistence) || void 0 === i2 || !i2.props[he]), this.config = this.requiredConfig(), this.startIfEnabled();
    }
    requiredConfig() {
      var e2 = this.instance.config.capture_exceptions, t2 = { capture_unhandled_errors: false, capture_unhandled_rejections: false, capture_console_errors: false };
      return C(e2) ? t2 = z(z({}, t2), e2) : (F(e2) ? this.remoteEnabled : e2) && (t2 = z(z({}, t2), {}, { capture_unhandled_errors: true, capture_unhandled_rejections: true })), t2;
    }
    get isEnabled() {
      return this.config.capture_console_errors || this.config.capture_unhandled_errors || this.config.capture_unhandled_rejections;
    }
    get hasHandlers() {
      return !F(this.unwrapOnError) && !F(this.unwrapUnhandledRejection) && !F(this.unwrapConsoleError);
    }
    startIfEnabled() {
      this.isEnabled && !this.hasHandlers && (oi.info("enabled, starting..."), this.loadScript(this.startCapturing));
    }
    loadScript(e2) {
      var t2, i2;
      this.hasHandlers && e2(), null === (t2 = p.__PosthogExtensions__) || void 0 === t2 || null === (i2 = t2.loadExternalDependency) || void 0 === i2 || i2.call(t2, this.instance, "exception-autocapture", (t3) => {
        if (t3) return oi.error("failed to load script", t3);
        e2();
      });
    }
    stopCapturing() {
      var e2, t2, i2;
      null === (e2 = this.unwrapOnError) || void 0 === e2 || e2.call(this), this.unwrapOnError = void 0, null === (t2 = this.unwrapUnhandledRejection) || void 0 === t2 || t2.call(this), this.unwrapUnhandledRejection = void 0, null === (i2 = this.unwrapConsoleError) || void 0 === i2 || i2.call(this), this.unwrapConsoleError = void 0;
    }
    onRemoteConfig(e2) {
      var t2 = e2.autocaptureExceptions;
      this.remoteEnabled = !!t2 || false, this.config = this.requiredConfig(), this.instance.persistence && this.instance.persistence.register({ [he]: this.remoteEnabled }), this.startIfEnabled();
    }
    captureException(e2) {
      var t2 = this.instance.requestRouter.endpointFor("ui");
      e2.$exception_personURL = "".concat(t2, "/project/").concat(this.instance.config.token, "/person/").concat(this.instance.get_distinct_id()), this.instance.exceptions.sendExceptionEvent(e2);
    }
  }
  function li(e2) {
    return !F(Event) && ui(e2, Event);
  }
  function ui(e2, t2) {
    try {
      return e2 instanceof t2;
    } catch (e3) {
      return false;
    }
  }
  function ci(e2, t2) {
    return Object.prototype.toString.call(e2) === "[object ".concat(t2, "]");
  }
  function di(e2) {
    return ci(e2, "DOMError");
  }
  var hi = /\(error: (.*)\)/, pi = 50, _i = "?";
  function vi(e2, t2, i2, r2) {
    var n2 = { platform: "web:javascript", filename: e2, function: "<anonymous>" === t2 ? _i : t2, in_app: true };
    return F(i2) || (n2.lineno = i2), F(r2) || (n2.colno = r2), n2;
  }
  var gi = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i, fi = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i, mi = /\((\S*)(?::(\d+))(?::(\d+))\)/, yi = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i, bi = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i, wi = function() {
    for (var e2 = arguments.length, t2 = new Array(e2), i2 = 0; i2 < e2; i2++) t2[i2] = arguments[i2];
    var r2 = t2.sort((e3, t3) => e3[0] - t3[0]).map((e3) => e3[1]);
    return function(e3) {
      for (var t3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, i3 = [], n2 = e3.split("\n"), s2 = t3; s2 < n2.length; s2++) {
        var o2 = n2[s2];
        if (!(o2.length > 1024)) {
          var a2 = hi.test(o2) ? o2.replace(hi, "$1") : o2;
          if (!a2.match(/\S*Error: /)) {
            for (var l2 of r2) {
              var u2 = l2(a2);
              if (u2) {
                i3.push(u2);
                break;
              }
            }
            if (i3.length >= pi) break;
          }
        }
      }
      return function(e4) {
        if (!e4.length) return [];
        var t4 = Array.from(e4);
        return t4.reverse(), t4.slice(0, pi).map((e5) => z(z({}, e5), {}, { filename: e5.filename || Si(t4).filename, function: e5.function || _i }));
      }(i3);
    };
  }(...[[30, (e2) => {
    var t2 = gi.exec(e2);
    if (t2) {
      var [, i2, r2, n2] = t2;
      return vi(i2, _i, +r2, +n2);
    }
    var s2 = fi.exec(e2);
    if (s2) {
      if (s2[2] && 0 === s2[2].indexOf("eval")) {
        var o2 = mi.exec(s2[2]);
        o2 && (s2[2] = o2[1], s2[3] = o2[2], s2[4] = o2[3]);
      }
      var [a2, l2] = Ii(s2[1] || _i, s2[2]);
      return vi(l2, a2, s2[3] ? +s2[3] : void 0, s2[4] ? +s2[4] : void 0);
    }
  }], [50, (e2) => {
    var t2 = yi.exec(e2);
    if (t2) {
      if (t2[3] && t2[3].indexOf(" > eval") > -1) {
        var i2 = bi.exec(t2[3]);
        i2 && (t2[1] = t2[1] || "eval", t2[3] = i2[1], t2[4] = i2[2], t2[5] = "");
      }
      var r2 = t2[3], n2 = t2[1] || _i;
      return [n2, r2] = Ii(n2, r2), vi(r2, n2, t2[4] ? +t2[4] : void 0, t2[5] ? +t2[5] : void 0);
    }
  }]]);
  function Si(e2) {
    return e2[e2.length - 1] || {};
  }
  var ki, Ei, xi, Ii = (e2, t2) => {
    var i2 = -1 !== e2.indexOf("safari-extension"), r2 = -1 !== e2.indexOf("safari-web-extension");
    return i2 || r2 ? [-1 !== e2.indexOf("@") ? e2.split("@")[0] : _i, i2 ? "safari-extension:".concat(t2) : "safari-web-extension:".concat(t2)] : [e2, t2];
  };
  var Ci = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
  function Pi(e2) {
    var t2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, i2 = e2.stacktrace || e2.stack || "", r2 = function(e3) {
      if (e3 && Fi.test(e3.message)) return 1;
      return 0;
    }(e2);
    try {
      var n2 = wi, s2 = function(e3, t3) {
        var i3 = function(e4) {
          var t4 = globalThis._posthogChunkIds;
          if (!t4) return {};
          var i4 = Object.keys(t4);
          return xi && i4.length === Ei || (Ei = i4.length, xi = i4.reduce((i5, r3) => {
            ki || (ki = {});
            var n3 = ki[r3];
            if (n3) i5[n3[0]] = n3[1];
            else for (var s3 = e4(r3), o2 = s3.length - 1; o2 >= 0; o2--) {
              var a2 = s3[o2], l2 = null == a2 ? void 0 : a2.filename, u2 = t4[r3];
              if (l2 && u2) {
                i5[l2] = u2, ki[r3] = [l2, u2];
                break;
              }
            }
            return i5;
          }, {})), xi;
        }(t3);
        return e3.forEach((e4) => {
          e4.filename && (e4.chunk_id = i3[e4.filename]);
        }), e3;
      }(n2(i2, r2), n2);
      return s2.slice(0, s2.length - t2);
    } catch (e3) {
    }
    return [];
  }
  var Fi = /Minified React error #\d+;/i;
  function Ti(e2, t2) {
    var i2, r2, n2 = Pi(e2), s2 = null === (i2 = null == t2 ? void 0 : t2.handled) || void 0 === i2 || i2, o2 = null !== (r2 = null == t2 ? void 0 : t2.synthetic) && void 0 !== r2 && r2;
    return { $exception_list: [{ type: null != t2 && t2.overrideExceptionType ? t2.overrideExceptionType : e2.name, value: null != t2 && t2.overrideExceptionMessage ? t2.overrideExceptionMessage : function(e3) {
      var t3 = e3.message;
      if (t3.error && "string" == typeof t3.error.message) return t3.error.message;
      return t3;
    }(e2), stacktrace: { frames: n2, type: "raw" }, mechanism: { handled: s2, synthetic: o2 } }], $exception_level: "error" };
  }
  function Ri(e2, t2) {
    var i2, r2, n2, s2 = null === (i2 = null == t2 ? void 0 : t2.handled) || void 0 === i2 || i2, o2 = null === (r2 = null == t2 ? void 0 : t2.synthetic) || void 0 === r2 || r2, a2 = { type: null != t2 && t2.overrideExceptionType ? t2.overrideExceptionType : null !== (n2 = null == t2 ? void 0 : t2.defaultExceptionType) && void 0 !== n2 ? n2 : "Error", value: null != t2 && t2.overrideExceptionMessage ? t2.overrideExceptionMessage : e2 || (null == t2 ? void 0 : t2.defaultExceptionMessage), mechanism: { handled: s2, synthetic: o2 } };
    if (null != t2 && t2.syntheticException) {
      var l2 = Pi(t2.syntheticException, 1);
      l2.length && (a2.stacktrace = { frames: l2, type: "raw" });
    }
    return { $exception_list: [a2], $exception_level: "error" };
  }
  function $i(e2) {
    return T(e2) && !R(e2) && f.indexOf(e2) >= 0;
  }
  function Oi(e2, t2) {
    var i2, r2, n2 = null === (i2 = null == t2 ? void 0 : t2.handled) || void 0 === i2 || i2, s2 = null === (r2 = null == t2 ? void 0 : t2.synthetic) || void 0 === r2 || r2, o2 = null != t2 && t2.overrideExceptionType ? t2.overrideExceptionType : li(e2) ? e2.constructor.name : "Error", a2 = null != t2 && t2.overrideExceptionMessage ? t2.overrideExceptionMessage : "Non-Error ".concat("exception", " captured with keys: ", function(e3) {
      var t3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40, i3 = Object.keys(e3);
      if (i3.sort(), !i3.length) return "[object has no keys]";
      for (var r3 = i3.length; r3 > 0; r3--) {
        var n3 = i3.slice(0, r3).join(", ");
        if (!(n3.length > t3)) return r3 === i3.length || n3.length <= t3 ? n3 : "".concat(n3.slice(0, t3), "...");
      }
      return "";
    }(e2)), l2 = { type: o2, value: a2, mechanism: { handled: n2, synthetic: s2 } };
    if (null != t2 && t2.syntheticException) {
      var u2 = Pi(null == t2 ? void 0 : t2.syntheticException, 1);
      u2.length && (l2.stacktrace = { frames: u2, type: "raw" });
    }
    return { $exception_list: [l2], $exception_level: $i(e2.level) ? e2.level : "error" };
  }
  function Mi(e2, t2) {
    var { error: i2, event: r2 } = e2, n2 = { $exception_list: [] }, s2 = i2 || r2;
    if (di(s2) || function(e3) {
      return ci(e3, "DOMException");
    }(s2)) {
      var o2 = s2;
      if (function(e3) {
        return "stack" in e3;
      }(s2)) n2 = Ti(s2, t2);
      else {
        var a2 = o2.name || (di(o2) ? "DOMError" : "DOMException"), l2 = o2.message ? "".concat(a2, ": ").concat(o2.message) : a2, u2 = di(o2) ? "DOMError" : "DOMException";
        n2 = Ri(l2, z(z({}, t2), {}, { overrideExceptionType: u2, defaultExceptionMessage: l2 }));
      }
      return "code" in o2 && (n2.$exception_DOMException_code = "".concat(o2.code)), n2;
    }
    if (function(e3) {
      return ci(e3, "ErrorEvent");
    }(s2) && s2.error) return Ti(s2.error, t2);
    if (function(e3) {
      switch (Object.prototype.toString.call(e3)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
          return true;
        default:
          return ui(e3, Error);
      }
    }(s2)) return Ti(s2, t2);
    if (function(e3) {
      return ci(e3, "Object");
    }(s2) || li(s2)) return Oi(s2, t2);
    if (F(i2) && T(r2)) {
      var c2 = "Error", d2 = r2, h2 = r2.match(Ci);
      return h2 && (c2 = h2[1], d2 = h2[2]), Ri(d2, z(z({}, t2), {}, { overrideExceptionType: c2, defaultExceptionMessage: d2 }));
    }
    return Ri(s2, t2);
  }
  function Ai(e2) {
    var t2, i2;
    return (null === (t2 = JSON.stringify(e2, (i2 = [], function(e3, t3) {
      if (C(t3)) {
        for (; i2.length > 0 && i2[i2.length - 1] !== this; ) i2.pop();
        return i2.includes(t3) ? "[Circular]" : (i2.push(t3), t3);
      }
      return t3;
    }))) || void 0 === t2 ? void 0 : t2.length) || 0;
  }
  function Li(e2) {
    var t2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 66060288e-1;
    if (e2.size >= t2 && e2.data.length > 1) {
      var i2 = Math.floor(e2.data.length / 2), r2 = e2.data.slice(0, i2), n2 = e2.data.slice(i2);
      return [Li({ size: Ai(r2), data: r2, sessionId: e2.sessionId, windowId: e2.windowId }), Li({ size: Ai(n2), data: n2, sessionId: e2.sessionId, windowId: e2.windowId })].flatMap((e3) => e3);
    }
    return [e2];
  }
  var Di = ((e2) => (e2[e2.DomContentLoaded = 0] = "DomContentLoaded", e2[e2.Load = 1] = "Load", e2[e2.FullSnapshot = 2] = "FullSnapshot", e2[e2.IncrementalSnapshot = 3] = "IncrementalSnapshot", e2[e2.Meta = 4] = "Meta", e2[e2.Custom = 5] = "Custom", e2[e2.Plugin = 6] = "Plugin", e2))(Di || {}), qi = ((e2) => (e2[e2.Mutation = 0] = "Mutation", e2[e2.MouseMove = 1] = "MouseMove", e2[e2.MouseInteraction = 2] = "MouseInteraction", e2[e2.Scroll = 3] = "Scroll", e2[e2.ViewportResize = 4] = "ViewportResize", e2[e2.Input = 5] = "Input", e2[e2.TouchMove = 6] = "TouchMove", e2[e2.MediaInteraction = 7] = "MediaInteraction", e2[e2.StyleSheetRule = 8] = "StyleSheetRule", e2[e2.CanvasMutation = 9] = "CanvasMutation", e2[e2.Font = 10] = "Font", e2[e2.Log = 11] = "Log", e2[e2.Drag = 12] = "Drag", e2[e2.StyleDeclaration = 13] = "StyleDeclaration", e2[e2.Selection = 14] = "Selection", e2[e2.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", e2[e2.CustomElement = 16] = "CustomElement", e2))(qi || {}), Ni = "[SessionRecording]", Bi = "redacted", Hi = { initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"], maskRequestFn: (e2) => e2, recordHeaders: false, recordBody: false, recordInitialRequests: false, recordPerformance: false, performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"], payloadSizeLimitBytes: 1e6, payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "analytics.google.com"] }, ji = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"], Ui = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"], zi = ["/s/", "/e/", "/i/"];
  function Wi(e2, t2, i2, r2) {
    if (O(e2)) return e2;
    var n2 = (null == t2 ? void 0 : t2["content-length"]) || function(e3) {
      return new Blob([e3]).size;
    }(e2);
    return T(n2) && (n2 = parseInt(n2)), n2 > i2 ? Ni + " ".concat(r2, " body too large to record (").concat(n2, " bytes)") : e2;
  }
  function Vi(e2, t2) {
    if (O(e2)) return e2;
    var i2 = e2;
    return _t(i2, false) || (i2 = Ni + " " + t2 + " body " + Bi), Y(Ui, (e3) => {
      var r2, n2;
      null !== (r2 = i2) && void 0 !== r2 && r2.length && -1 !== (null === (n2 = i2) || void 0 === n2 ? void 0 : n2.indexOf(e3)) && (i2 = Ni + " " + t2 + " body " + Bi + " as might contain: " + e3);
    }), i2;
  }
  var Gi = (e2, t2) => {
    var i2, r2, n2, s2 = { payloadSizeLimitBytes: Hi.payloadSizeLimitBytes, performanceEntryTypeToObserve: [...Hi.performanceEntryTypeToObserve], payloadHostDenyList: [...t2.payloadHostDenyList || [], ...Hi.payloadHostDenyList] }, o2 = false !== e2.session_recording.recordHeaders && t2.recordHeaders, a2 = false !== e2.session_recording.recordBody && t2.recordBody, l2 = false !== e2.capture_performance && t2.recordPerformance, u2 = (i2 = s2, n2 = Math.min(1e6, null !== (r2 = i2.payloadSizeLimitBytes) && void 0 !== r2 ? r2 : 1e6), (e3) => (null != e3 && e3.requestBody && (e3.requestBody = Wi(e3.requestBody, e3.requestHeaders, n2, "Request")), null != e3 && e3.responseBody && (e3.responseBody = Wi(e3.responseBody, e3.responseHeaders, n2, "Response")), e3)), c2 = (t3) => {
      return u2(((e3, t4) => {
        var i4, r4 = St(e3.name), n3 = 0 === t4.indexOf("http") ? null === (i4 = St(t4)) || void 0 === i4 ? void 0 : i4.pathname : t4;
        "/" === n3 && (n3 = "");
        var s3 = null == r4 ? void 0 : r4.pathname.replace(n3 || "", "");
        if (!(r4 && s3 && zi.some((e4) => 0 === s3.indexOf(e4)))) return e3;
      })((r3 = (i3 = t3).requestHeaders, O(r3) || Y(Object.keys(null != r3 ? r3 : {}), (e3) => {
        ji.includes(e3.toLowerCase()) && (r3[e3] = Bi);
      }), i3), e2.api_host));
      var i3, r3;
    }, d2 = I(e2.session_recording.maskNetworkRequestFn);
    return d2 && I(e2.session_recording.maskCapturedNetworkRequestFn) && N.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored."), d2 && (e2.session_recording.maskCapturedNetworkRequestFn = (t3) => {
      var i3 = e2.session_recording.maskNetworkRequestFn({ url: t3.name });
      return z(z({}, t3), {}, { name: null == i3 ? void 0 : i3.url });
    }), s2.maskRequestFn = I(e2.session_recording.maskCapturedNetworkRequestFn) ? (t3) => {
      var i3, r3, n3, s3 = c2(t3);
      return s3 && null !== (i3 = null === (r3 = (n3 = e2.session_recording).maskCapturedNetworkRequestFn) || void 0 === r3 ? void 0 : r3.call(n3, s3)) && void 0 !== i3 ? i3 : void 0;
    } : (e3) => function(e4) {
      if (!F(e4)) return e4.requestBody = Vi(e4.requestBody, "Request"), e4.responseBody = Vi(e4.responseBody, "Response"), e4;
    }(c2(e3)), z(z(z({}, Hi), s2), {}, { recordHeaders: o2, recordBody: a2, recordPerformance: l2, recordInitialRequests: l2 });
  };
  function Ji(e2, t2, i2, r2, n2) {
    return t2 > i2 && (N.warn("min cannot be greater than max."), t2 = i2), M(e2) ? e2 > i2 ? (r2 && N.warn(r2 + " cannot be  greater than max: " + i2 + ". Using max value instead."), i2) : e2 < t2 ? (r2 && N.warn(r2 + " cannot be less than min: " + t2 + ". Using min value instead."), t2) : e2 : (r2 && N.warn(r2 + " must be a number. using max or fallback. max: " + i2 + ", fallback: " + n2), Ji(n2 || i2, t2, i2, r2));
  }
  class Yi {
    constructor(e2) {
      var t2, i2, r2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      W(this, "bucketSize", 100), W(this, "refillRate", 10), W(this, "mutationBuckets", {}), W(this, "loggedTracker", {}), W(this, "refillBuckets", () => {
        Object.keys(this.mutationBuckets).forEach((e3) => {
          this.mutationBuckets[e3] = this.mutationBuckets[e3] + this.refillRate, this.mutationBuckets[e3] >= this.bucketSize && delete this.mutationBuckets[e3];
        });
      }), W(this, "getNodeOrRelevantParent", (e3) => {
        var t3 = this.rrweb.mirror.getNode(e3);
        if ("svg" !== (null == t3 ? void 0 : t3.nodeName) && t3 instanceof Element) {
          var i3 = t3.closest("svg");
          if (i3) return [this.rrweb.mirror.getId(i3), i3];
        }
        return [e3, t3];
      }), W(this, "numberOfChanges", (e3) => {
        var t3, i3, r3, n2, s2, o2, a2, l2;
        return (null !== (t3 = null === (i3 = e3.removes) || void 0 === i3 ? void 0 : i3.length) && void 0 !== t3 ? t3 : 0) + (null !== (r3 = null === (n2 = e3.attributes) || void 0 === n2 ? void 0 : n2.length) && void 0 !== r3 ? r3 : 0) + (null !== (s2 = null === (o2 = e3.texts) || void 0 === o2 ? void 0 : o2.length) && void 0 !== s2 ? s2 : 0) + (null !== (a2 = null === (l2 = e3.adds) || void 0 === l2 ? void 0 : l2.length) && void 0 !== a2 ? a2 : 0);
      }), W(this, "throttleMutations", (e3) => {
        if (3 !== e3.type || 0 !== e3.data.source) return e3;
        var t3 = e3.data, i3 = this.numberOfChanges(t3);
        t3.attributes && (t3.attributes = t3.attributes.filter((e4) => {
          var t4, i4, r4, [n2, s2] = this.getNodeOrRelevantParent(e4.id);
          if (0 === this.mutationBuckets[n2]) return false;
          (this.mutationBuckets[n2] = null !== (t4 = this.mutationBuckets[n2]) && void 0 !== t4 ? t4 : this.bucketSize, this.mutationBuckets[n2] = Math.max(this.mutationBuckets[n2] - 1, 0), 0 === this.mutationBuckets[n2]) && (this.loggedTracker[n2] || (this.loggedTracker[n2] = true, null === (i4 = (r4 = this.options).onBlockedNode) || void 0 === i4 || i4.call(r4, n2, s2)));
          return e4;
        }));
        var r3 = this.numberOfChanges(t3);
        return 0 !== r3 || i3 === r3 ? e3 : void 0;
      }), this.rrweb = e2, this.options = r2, this.refillRate = Ji(null !== (t2 = this.options.refillRate) && void 0 !== t2 ? t2 : this.refillRate, 0, 100, "mutation throttling refill rate"), this.bucketSize = Ji(null !== (i2 = this.options.bucketSize) && void 0 !== i2 ? i2 : this.bucketSize, 0, 100, "mutation throttling bucket size"), setInterval(() => {
        this.refillBuckets();
      }, 1e3);
    }
  }
  var Ki = Uint8Array, Xi = Uint16Array, Qi = Uint32Array, Zi = new Ki([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]), er = new Ki([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]), tr = new Ki([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]), ir = function(e2, t2) {
    for (var i2 = new Xi(31), r2 = 0; r2 < 31; ++r2) i2[r2] = t2 += 1 << e2[r2 - 1];
    var n2 = new Qi(i2[30]);
    for (r2 = 1; r2 < 30; ++r2) for (var s2 = i2[r2]; s2 < i2[r2 + 1]; ++s2) n2[s2] = s2 - i2[r2] << 5 | r2;
    return [i2, n2];
  }, rr = ir(Zi, 2), nr = rr[0], sr = rr[1];
  nr[28] = 258, sr[258] = 28;
  for (var or = ir(er, 0)[1], ar = new Xi(32768), lr = 0; lr < 32768; ++lr) {
    var ur = (43690 & lr) >>> 1 | (21845 & lr) << 1;
    ur = (61680 & (ur = (52428 & ur) >>> 2 | (13107 & ur) << 2)) >>> 4 | (3855 & ur) << 4, ar[lr] = ((65280 & ur) >>> 8 | (255 & ur) << 8) >>> 1;
  }
  var cr = function(e2, t2, i2) {
    for (var r2 = e2.length, n2 = 0, s2 = new Xi(t2); n2 < r2; ++n2) ++s2[e2[n2] - 1];
    var o2, a2 = new Xi(t2);
    for (n2 = 0; n2 < t2; ++n2) a2[n2] = a2[n2 - 1] + s2[n2 - 1] << 1;
    for (o2 = new Xi(r2), n2 = 0; n2 < r2; ++n2) o2[n2] = ar[a2[e2[n2] - 1]++] >>> 15 - e2[n2];
    return o2;
  }, dr = new Ki(288);
  for (lr = 0; lr < 144; ++lr) dr[lr] = 8;
  for (lr = 144; lr < 256; ++lr) dr[lr] = 9;
  for (lr = 256; lr < 280; ++lr) dr[lr] = 7;
  for (lr = 280; lr < 288; ++lr) dr[lr] = 8;
  var hr = new Ki(32);
  for (lr = 0; lr < 32; ++lr) hr[lr] = 5;
  var pr = cr(dr, 9), _r = cr(hr, 5), vr = function(e2) {
    return (e2 / 8 >> 0) + (7 & e2 && 1);
  }, gr = function(e2, t2, i2) {
    (null == i2 || i2 > e2.length) && (i2 = e2.length);
    var r2 = new (e2 instanceof Xi ? Xi : e2 instanceof Qi ? Qi : Ki)(i2 - t2);
    return r2.set(e2.subarray(t2, i2)), r2;
  }, fr = function(e2, t2, i2) {
    i2 <<= 7 & t2;
    var r2 = t2 / 8 >> 0;
    e2[r2] |= i2, e2[r2 + 1] |= i2 >>> 8;
  }, mr = function(e2, t2, i2) {
    i2 <<= 7 & t2;
    var r2 = t2 / 8 >> 0;
    e2[r2] |= i2, e2[r2 + 1] |= i2 >>> 8, e2[r2 + 2] |= i2 >>> 16;
  }, yr = function(e2, t2) {
    for (var i2 = [], r2 = 0; r2 < e2.length; ++r2) e2[r2] && i2.push({ s: r2, f: e2[r2] });
    var n2 = i2.length, s2 = i2.slice();
    if (!n2) return [new Ki(0), 0];
    if (1 == n2) {
      var o2 = new Ki(i2[0].s + 1);
      return o2[i2[0].s] = 1, [o2, 1];
    }
    i2.sort(function(e3, t3) {
      return e3.f - t3.f;
    }), i2.push({ s: -1, f: 25001 });
    var a2 = i2[0], l2 = i2[1], u2 = 0, c2 = 1, d2 = 2;
    for (i2[0] = { s: -1, f: a2.f + l2.f, l: a2, r: l2 }; c2 != n2 - 1; ) a2 = i2[i2[u2].f < i2[d2].f ? u2++ : d2++], l2 = i2[u2 != c2 && i2[u2].f < i2[d2].f ? u2++ : d2++], i2[c2++] = { s: -1, f: a2.f + l2.f, l: a2, r: l2 };
    var h2 = s2[0].s;
    for (r2 = 1; r2 < n2; ++r2) s2[r2].s > h2 && (h2 = s2[r2].s);
    var p2 = new Xi(h2 + 1), _2 = br(i2[c2 - 1], p2, 0);
    if (_2 > t2) {
      r2 = 0;
      var v2 = 0, g3 = _2 - t2, f2 = 1 << g3;
      for (s2.sort(function(e3, t3) {
        return p2[t3.s] - p2[e3.s] || e3.f - t3.f;
      }); r2 < n2; ++r2) {
        var m2 = s2[r2].s;
        if (!(p2[m2] > t2)) break;
        v2 += f2 - (1 << _2 - p2[m2]), p2[m2] = t2;
      }
      for (v2 >>>= g3; v2 > 0; ) {
        var y2 = s2[r2].s;
        p2[y2] < t2 ? v2 -= 1 << t2 - p2[y2]++ - 1 : ++r2;
      }
      for (; r2 >= 0 && v2; --r2) {
        var b2 = s2[r2].s;
        p2[b2] == t2 && (--p2[b2], ++v2);
      }
      _2 = t2;
    }
    return [new Ki(p2), _2];
  }, br = function(e2, t2, i2) {
    return -1 == e2.s ? Math.max(br(e2.l, t2, i2 + 1), br(e2.r, t2, i2 + 1)) : t2[e2.s] = i2;
  }, wr = function(e2) {
    for (var t2 = e2.length; t2 && !e2[--t2]; ) ;
    for (var i2 = new Xi(++t2), r2 = 0, n2 = e2[0], s2 = 1, o2 = function(e3) {
      i2[r2++] = e3;
    }, a2 = 1; a2 <= t2; ++a2) if (e2[a2] == n2 && a2 != t2) ++s2;
    else {
      if (!n2 && s2 > 2) {
        for (; s2 > 138; s2 -= 138) o2(32754);
        s2 > 2 && (o2(s2 > 10 ? s2 - 11 << 5 | 28690 : s2 - 3 << 5 | 12305), s2 = 0);
      } else if (s2 > 3) {
        for (o2(n2), --s2; s2 > 6; s2 -= 6) o2(8304);
        s2 > 2 && (o2(s2 - 3 << 5 | 8208), s2 = 0);
      }
      for (; s2--; ) o2(n2);
      s2 = 1, n2 = e2[a2];
    }
    return [i2.subarray(0, r2), t2];
  }, Sr = function(e2, t2) {
    for (var i2 = 0, r2 = 0; r2 < t2.length; ++r2) i2 += e2[r2] * t2[r2];
    return i2;
  }, kr = function(e2, t2, i2) {
    var r2 = i2.length, n2 = vr(t2 + 2);
    e2[n2] = 255 & r2, e2[n2 + 1] = r2 >>> 8, e2[n2 + 2] = 255 ^ e2[n2], e2[n2 + 3] = 255 ^ e2[n2 + 1];
    for (var s2 = 0; s2 < r2; ++s2) e2[n2 + s2 + 4] = i2[s2];
    return 8 * (n2 + 4 + r2);
  }, Er = function(e2, t2, i2, r2, n2, s2, o2, a2, l2, u2, c2) {
    fr(t2, c2++, i2), ++n2[256];
    for (var d2 = yr(n2, 15), h2 = d2[0], p2 = d2[1], _2 = yr(s2, 15), v2 = _2[0], g3 = _2[1], f2 = wr(h2), m2 = f2[0], y2 = f2[1], b2 = wr(v2), w2 = b2[0], S2 = b2[1], k2 = new Xi(19), E2 = 0; E2 < m2.length; ++E2) k2[31 & m2[E2]]++;
    for (E2 = 0; E2 < w2.length; ++E2) k2[31 & w2[E2]]++;
    for (var x2 = yr(k2, 7), I2 = x2[0], C2 = x2[1], P2 = 19; P2 > 4 && !I2[tr[P2 - 1]]; --P2) ;
    var F2, T2, R2, $2, O2 = u2 + 5 << 3, M2 = Sr(n2, dr) + Sr(s2, hr) + o2, A2 = Sr(n2, h2) + Sr(s2, v2) + o2 + 14 + 3 * P2 + Sr(k2, I2) + (2 * k2[16] + 3 * k2[17] + 7 * k2[18]);
    if (O2 <= M2 && O2 <= A2) return kr(t2, c2, e2.subarray(l2, l2 + u2));
    if (fr(t2, c2, 1 + (A2 < M2)), c2 += 2, A2 < M2) {
      F2 = cr(h2, p2), T2 = h2, R2 = cr(v2, g3), $2 = v2;
      var L2 = cr(I2, C2);
      fr(t2, c2, y2 - 257), fr(t2, c2 + 5, S2 - 1), fr(t2, c2 + 10, P2 - 4), c2 += 14;
      for (E2 = 0; E2 < P2; ++E2) fr(t2, c2 + 3 * E2, I2[tr[E2]]);
      c2 += 3 * P2;
      for (var D2 = [m2, w2], q2 = 0; q2 < 2; ++q2) {
        var N2 = D2[q2];
        for (E2 = 0; E2 < N2.length; ++E2) {
          var B2 = 31 & N2[E2];
          fr(t2, c2, L2[B2]), c2 += I2[B2], B2 > 15 && (fr(t2, c2, N2[E2] >>> 5 & 127), c2 += N2[E2] >>> 12);
        }
      }
    } else F2 = pr, T2 = dr, R2 = _r, $2 = hr;
    for (E2 = 0; E2 < a2; ++E2) if (r2[E2] > 255) {
      B2 = r2[E2] >>> 18 & 31;
      mr(t2, c2, F2[B2 + 257]), c2 += T2[B2 + 257], B2 > 7 && (fr(t2, c2, r2[E2] >>> 23 & 31), c2 += Zi[B2]);
      var H2 = 31 & r2[E2];
      mr(t2, c2, R2[H2]), c2 += $2[H2], H2 > 3 && (mr(t2, c2, r2[E2] >>> 5 & 8191), c2 += er[H2]);
    } else mr(t2, c2, F2[r2[E2]]), c2 += T2[r2[E2]];
    return mr(t2, c2, F2[256]), c2 + T2[256];
  }, xr = new Qi([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]), Ir = function() {
    for (var e2 = new Qi(256), t2 = 0; t2 < 256; ++t2) {
      for (var i2 = t2, r2 = 9; --r2; ) i2 = (1 & i2 && 3988292384) ^ i2 >>> 1;
      e2[t2] = i2;
    }
    return e2;
  }(), Cr = function() {
    var e2 = 4294967295;
    return { p: function(t2) {
      for (var i2 = e2, r2 = 0; r2 < t2.length; ++r2) i2 = Ir[255 & i2 ^ t2[r2]] ^ i2 >>> 8;
      e2 = i2;
    }, d: function() {
      return 4294967295 ^ e2;
    } };
  }, Pr = function(e2, t2, i2, r2, n2) {
    return function(e3, t3, i3, r3, n3, s2) {
      var o2 = e3.length, a2 = new Ki(r3 + o2 + 5 * (1 + Math.floor(o2 / 7e3)) + n3), l2 = a2.subarray(r3, a2.length - n3), u2 = 0;
      if (!t3 || o2 < 8) for (var c2 = 0; c2 <= o2; c2 += 65535) {
        var d2 = c2 + 65535;
        d2 < o2 ? u2 = kr(l2, u2, e3.subarray(c2, d2)) : (l2[c2] = s2, u2 = kr(l2, u2, e3.subarray(c2, o2)));
      }
      else {
        for (var h2 = xr[t3 - 1], p2 = h2 >>> 13, _2 = 8191 & h2, v2 = (1 << i3) - 1, g3 = new Xi(32768), f2 = new Xi(v2 + 1), m2 = Math.ceil(i3 / 3), y2 = 2 * m2, b2 = function(t4) {
          return (e3[t4] ^ e3[t4 + 1] << m2 ^ e3[t4 + 2] << y2) & v2;
        }, w2 = new Qi(25e3), S2 = new Xi(288), k2 = new Xi(32), E2 = 0, x2 = 0, I2 = (c2 = 0, 0), C2 = 0, P2 = 0; c2 < o2; ++c2) {
          var F2 = b2(c2), T2 = 32767 & c2, R2 = f2[F2];
          if (g3[T2] = R2, f2[F2] = T2, C2 <= c2) {
            var $2 = o2 - c2;
            if ((E2 > 7e3 || I2 > 24576) && $2 > 423) {
              u2 = Er(e3, l2, 0, w2, S2, k2, x2, I2, P2, c2 - P2, u2), I2 = E2 = x2 = 0, P2 = c2;
              for (var O2 = 0; O2 < 286; ++O2) S2[O2] = 0;
              for (O2 = 0; O2 < 30; ++O2) k2[O2] = 0;
            }
            var M2 = 2, A2 = 0, L2 = _2, D2 = T2 - R2 & 32767;
            if ($2 > 2 && F2 == b2(c2 - D2)) for (var q2 = Math.min(p2, $2) - 1, N2 = Math.min(32767, c2), B2 = Math.min(258, $2); D2 <= N2 && --L2 && T2 != R2; ) {
              if (e3[c2 + M2] == e3[c2 + M2 - D2]) {
                for (var H2 = 0; H2 < B2 && e3[c2 + H2] == e3[c2 + H2 - D2]; ++H2) ;
                if (H2 > M2) {
                  if (M2 = H2, A2 = D2, H2 > q2) break;
                  var j2 = Math.min(D2, H2 - 2), U2 = 0;
                  for (O2 = 0; O2 < j2; ++O2) {
                    var z2 = c2 - D2 + O2 + 32768 & 32767, W2 = z2 - g3[z2] + 32768 & 32767;
                    W2 > U2 && (U2 = W2, R2 = z2);
                  }
                }
              }
              D2 += (T2 = R2) - (R2 = g3[T2]) + 32768 & 32767;
            }
            if (A2) {
              w2[I2++] = 268435456 | sr[M2] << 18 | or[A2];
              var V2 = 31 & sr[M2], G2 = 31 & or[A2];
              x2 += Zi[V2] + er[G2], ++S2[257 + V2], ++k2[G2], C2 = c2 + M2, ++E2;
            } else w2[I2++] = e3[c2], ++S2[e3[c2]];
          }
        }
        u2 = Er(e3, l2, s2, w2, S2, k2, x2, I2, P2, c2 - P2, u2);
      }
      return gr(a2, 0, r3 + vr(u2) + n3);
    }(e2, null == t2.level ? 6 : t2.level, null == t2.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(e2.length)))) : 12 + t2.mem, i2, r2, true);
  }, Fr = function(e2, t2, i2) {
    for (; i2; ++t2) e2[t2] = i2, i2 >>>= 8;
  }, Tr = function(e2, t2) {
    var i2 = t2.filename;
    if (e2[0] = 31, e2[1] = 139, e2[2] = 8, e2[8] = t2.level < 2 ? 4 : 9 == t2.level ? 2 : 0, e2[9] = 3, 0 != t2.mtime && Fr(e2, 4, Math.floor(new Date(t2.mtime || Date.now()) / 1e3)), i2) {
      e2[3] = 8;
      for (var r2 = 0; r2 <= i2.length; ++r2) e2[r2 + 10] = i2.charCodeAt(r2);
    }
  }, Rr = function(e2) {
    return 10 + (e2.filename && e2.filename.length + 1 || 0);
  };
  function $r(e2, t2) {
    void 0 === t2 && (t2 = {});
    var i2 = Cr(), r2 = e2.length;
    i2.p(e2);
    var n2 = Pr(e2, t2, Rr(t2), 8), s2 = n2.length;
    return Tr(n2, t2), Fr(n2, s2 - 8, i2.d()), Fr(n2, s2 - 4, r2), n2;
  }
  function Or(e2, t2) {
    var i2 = e2.length;
    if ("undefined" != typeof TextEncoder) return new TextEncoder().encode(e2);
    for (var r2 = new Ki(e2.length + (e2.length >>> 1)), n2 = 0, s2 = function(e3) {
      r2[n2++] = e3;
    }, o2 = 0; o2 < i2; ++o2) {
      if (n2 + 5 > r2.length) {
        var a2 = new Ki(n2 + 8 + (i2 - o2 << 1));
        a2.set(r2), r2 = a2;
      }
      var l2 = e2.charCodeAt(o2);
      l2 < 128 || t2 ? s2(l2) : l2 < 2048 ? (s2(192 | l2 >>> 6), s2(128 | 63 & l2)) : l2 > 55295 && l2 < 57344 ? (s2(240 | (l2 = 65536 + (1047552 & l2) | 1023 & e2.charCodeAt(++o2)) >>> 18), s2(128 | l2 >>> 12 & 63), s2(128 | l2 >>> 6 & 63), s2(128 | 63 & l2)) : (s2(224 | l2 >>> 12), s2(128 | l2 >>> 6 & 63), s2(128 | 63 & l2));
    }
    return gr(r2, 0, n2);
  }
  function Mr(e2, t2) {
    return function(e3) {
      for (var t3 = 0, i2 = 0; i2 < e3.length; i2++) t3 = (t3 << 5) - t3 + e3.charCodeAt(i2), t3 |= 0;
      return Math.abs(t3);
    }(e2) % 100 < Ji(100 * t2, 0, 100);
  }
  var Ar = "[SessionRecording]", Lr = B(Ar);
  function Dr() {
    var e2, t2;
    return null == p || null === (e2 = p.__PosthogExtensions__) || void 0 === e2 || null === (t2 = e2.rrweb) || void 0 === t2 ? void 0 : t2.record;
  }
  var qr = 3e5, Nr = [qi.MouseMove, qi.MouseInteraction, qi.Scroll, qi.ViewportResize, qi.Input, qi.TouchMove, qi.MediaInteraction, qi.Drag], Br = (e2) => ({ rrwebMethod: e2, enqueuedAt: Date.now(), attempt: 1 });
  function Hr(e2) {
    return function(e3, t2) {
      for (var i2 = "", r2 = 0; r2 < e3.length; ) {
        var n2 = e3[r2++];
        i2 += String.fromCharCode(n2);
      }
      return i2;
    }($r(Or(JSON.stringify(e2))));
  }
  function jr(e2) {
    return e2.type === Di.Custom && "sessionIdle" === e2.data.tag;
  }
  function Ur(e2, t2) {
    return t2.some((t3) => "regex" === t3.matching && new RegExp(t3.url).test(e2));
  }
  class zr {
    get sessionIdleThresholdMilliseconds() {
      return this.instance.config.session_recording.session_idle_threshold_ms || 3e5;
    }
    get started() {
      return this._captureStarted;
    }
    get sessionManager() {
      if (!this.instance.sessionManager) throw new Error(Ar + " must be started with a valid sessionManager.");
      return this.instance.sessionManager;
    }
    get fullSnapshotIntervalMillis() {
      var e2, t2;
      return "trigger_pending" === this.triggerStatus ? 6e4 : null !== (e2 = null === (t2 = this.instance.config.session_recording) || void 0 === t2 ? void 0 : t2.full_snapshot_interval_millis) && void 0 !== e2 ? e2 : qr;
    }
    get isSampled() {
      var e2 = this.instance.get_property(xe);
      return A(e2) ? e2 : null;
    }
    get sessionDuration() {
      var e2, t2, i2 = null === (e2 = this.buffer) || void 0 === e2 ? void 0 : e2.data[(null === (t2 = this.buffer) || void 0 === t2 ? void 0 : t2.data.length) - 1], { sessionStartTimestamp: r2 } = this.sessionManager.checkAndGetSessionAndWindowId(true);
      return i2 ? i2.timestamp - r2 : null;
    }
    get isRecordingEnabled() {
      var e2 = !!this.instance.get_property(ge), i2 = !this.instance.config.disable_session_recording;
      return t$1 && e2 && i2;
    }
    get isConsoleLogCaptureEnabled() {
      var e2 = !!this.instance.get_property(fe), t2 = this.instance.config.enable_recording_console_log;
      return null != t2 ? t2 : e2;
    }
    get canvasRecording() {
      var e2, t2, i2, r2, n2, s2, o2 = this.instance.config.session_recording.captureCanvas, a2 = this.instance.get_property(be), l2 = null !== (e2 = null !== (t2 = null == o2 ? void 0 : o2.recordCanvas) && void 0 !== t2 ? t2 : null == a2 ? void 0 : a2.enabled) && void 0 !== e2 && e2, u2 = null !== (i2 = null !== (r2 = null == o2 ? void 0 : o2.canvasFps) && void 0 !== r2 ? r2 : null == a2 ? void 0 : a2.fps) && void 0 !== i2 ? i2 : 4, c2 = null !== (n2 = null !== (s2 = null == o2 ? void 0 : o2.canvasQuality) && void 0 !== s2 ? s2 : null == a2 ? void 0 : a2.quality) && void 0 !== n2 ? n2 : 0.4;
      if ("string" == typeof c2) {
        var d2 = parseFloat(c2);
        c2 = isNaN(d2) ? 0.4 : d2;
      }
      return { enabled: l2, fps: Ji(u2, 0, 12, "canvas recording fps", 4), quality: Ji(c2, 0, 1, "canvas recording quality", 0.4) };
    }
    get networkPayloadCapture() {
      var e2, t2, i2 = this.instance.get_property(me), r2 = { recordHeaders: null === (e2 = this.instance.config.session_recording) || void 0 === e2 ? void 0 : e2.recordHeaders, recordBody: null === (t2 = this.instance.config.session_recording) || void 0 === t2 ? void 0 : t2.recordBody }, n2 = (null == r2 ? void 0 : r2.recordHeaders) || (null == i2 ? void 0 : i2.recordHeaders), s2 = (null == r2 ? void 0 : r2.recordBody) || (null == i2 ? void 0 : i2.recordBody), o2 = C(this.instance.config.capture_performance) ? this.instance.config.capture_performance.network_timing : this.instance.config.capture_performance, a2 = !!(A(o2) ? o2 : null == i2 ? void 0 : i2.capturePerformance);
      return n2 || s2 || a2 ? { recordHeaders: n2, recordBody: s2, recordPerformance: a2 } : void 0;
    }
    get masking() {
      var e2, t2, i2, r2, n2, s2, o2 = this.instance.get_property(ye), a2 = { maskAllInputs: null === (e2 = this.instance.config.session_recording) || void 0 === e2 ? void 0 : e2.maskAllInputs, maskTextSelector: null === (t2 = this.instance.config.session_recording) || void 0 === t2 ? void 0 : t2.maskTextSelector, blockSelector: null === (i2 = this.instance.config.session_recording) || void 0 === i2 ? void 0 : i2.blockSelector }, l2 = null !== (r2 = null == a2 ? void 0 : a2.maskAllInputs) && void 0 !== r2 ? r2 : null == o2 ? void 0 : o2.maskAllInputs, u2 = null !== (n2 = null == a2 ? void 0 : a2.maskTextSelector) && void 0 !== n2 ? n2 : null == o2 ? void 0 : o2.maskTextSelector, c2 = null !== (s2 = null == a2 ? void 0 : a2.blockSelector) && void 0 !== s2 ? s2 : null == o2 ? void 0 : o2.blockSelector;
      return F(l2) && F(u2) && F(c2) ? void 0 : { maskAllInputs: null == l2 || l2, maskTextSelector: u2, blockSelector: c2 };
    }
    get sampleRate() {
      var e2 = this.instance.get_property(we);
      return M(e2) ? e2 : null;
    }
    get minimumDuration() {
      var e2 = this.instance.get_property(Se);
      return M(e2) ? e2 : null;
    }
    get status() {
      return this.receivedDecide ? this.isRecordingEnabled ? false === this.isSampled ? "disabled" : this._urlBlocked ? "paused" : O(this._linkedFlag) || this._linkedFlagSeen ? "trigger_pending" === this.triggerStatus ? "buffering" : A(this.isSampled) ? this.isSampled ? "sampled" : "disabled" : "active" : "buffering" : "disabled" : "buffering";
    }
    get urlTriggerStatus() {
      var e2;
      return 0 === this._urlTriggers.length ? "trigger_disabled" : (null === (e2 = this.instance) || void 0 === e2 ? void 0 : e2.get_property(Ie)) === this.sessionId ? "trigger_activated" : "trigger_pending";
    }
    get eventTriggerStatus() {
      var e2;
      return 0 === this._eventTriggers.length ? "trigger_disabled" : (null === (e2 = this.instance) || void 0 === e2 ? void 0 : e2.get_property(Ce)) === this.sessionId ? "trigger_activated" : "trigger_pending";
    }
    get triggerStatus() {
      var e2 = "trigger_activated" === this.eventTriggerStatus || "trigger_activated" === this.urlTriggerStatus, t2 = "trigger_pending" === this.eventTriggerStatus || "trigger_pending" === this.urlTriggerStatus;
      return e2 ? "trigger_activated" : t2 ? "trigger_pending" : "trigger_disabled";
    }
    constructor(e2) {
      if (W(this, "queuedRRWebEvents", []), W(this, "isIdle", "unknown"), W(this, "_linkedFlagSeen", false), W(this, "_lastActivityTimestamp", Date.now()), W(this, "_linkedFlag", null), W(this, "_removePageViewCaptureHook", void 0), W(this, "_onSessionIdListener", void 0), W(this, "_persistDecideOnSessionListener", void 0), W(this, "_samplingSessionListener", void 0), W(this, "_urlTriggers", []), W(this, "_urlBlocklist", []), W(this, "_urlBlocked", false), W(this, "_eventTriggers", []), W(this, "_removeEventTriggerCaptureHook", void 0), W(this, "_forceAllowLocalhostNetworkCapture", false), W(this, "_onBeforeUnload", () => {
        this._flushBuffer();
      }), W(this, "_onOffline", () => {
        this._tryAddCustomEvent("browser offline", {});
      }), W(this, "_onOnline", () => {
        this._tryAddCustomEvent("browser online", {});
      }), W(this, "_onVisibilityChange", () => {
        if (null != a$1 && a$1.visibilityState) {
          var e3 = "window " + a$1.visibilityState;
          this._tryAddCustomEvent(e3, {});
        }
      }), this.instance = e2, this._captureStarted = false, this._endpoint = "/s/", this.stopRrweb = void 0, this.receivedDecide = false, !this.instance.sessionManager) throw Lr.error("started without valid sessionManager"), new Error(Ar + " started without valid sessionManager. This is a bug.");
      if (this.instance.config.__preview_experimental_cookieless_mode) throw new Error(Ar + " cannot be used with __preview_experimental_cookieless_mode.");
      var { sessionId: t2, windowId: i2 } = this.sessionManager.checkAndGetSessionAndWindowId();
      this.sessionId = t2, this.windowId = i2, this.buffer = this.clearBuffer(), this.sessionIdleThresholdMilliseconds >= this.sessionManager.sessionTimeoutMs && Lr.warn("session_idle_threshold_ms (".concat(this.sessionIdleThresholdMilliseconds, ") is greater than the session timeout (").concat(this.sessionManager.sessionTimeoutMs, "). Session will never be detected as idle"));
    }
    startIfEnabledOrStop(e2) {
      this.isRecordingEnabled ? (this._startCapture(e2), oe(t$1, "beforeunload", this._onBeforeUnload), oe(t$1, "offline", this._onOffline), oe(t$1, "online", this._onOnline), oe(t$1, "visibilitychange", this._onVisibilityChange), this._setupSampling(), this._addEventTriggerListener(), O(this._removePageViewCaptureHook) && (this._removePageViewCaptureHook = this.instance.on("eventCaptured", (e3) => {
        try {
          if ("$pageview" === e3.event) {
            var t2 = null != e3 && e3.properties.$current_url ? this._maskUrl(null == e3 ? void 0 : e3.properties.$current_url) : "";
            if (!t2) return;
            this._tryAddCustomEvent("$pageview", { href: t2 });
          }
        } catch (e4) {
          Lr.error("Could not add $pageview to rrweb session", e4);
        }
      })), this._onSessionIdListener || (this._onSessionIdListener = this.sessionManager.onSessionId((e3, t2, i2) => {
        var r2, n2, s2, o2;
        i2 && (this._tryAddCustomEvent("$session_id_change", { sessionId: e3, windowId: t2, changeReason: i2 }), null === (r2 = this.instance) || void 0 === r2 || null === (n2 = r2.persistence) || void 0 === n2 || n2.unregister(Ce), null === (s2 = this.instance) || void 0 === s2 || null === (o2 = s2.persistence) || void 0 === o2 || o2.unregister(Ie));
      }))) : this.stopRecording();
    }
    stopRecording() {
      var e2, i2, r2, n2;
      this._captureStarted && this.stopRrweb && (this.stopRrweb(), this.stopRrweb = void 0, this._captureStarted = false, null == t$1 || t$1.removeEventListener("beforeunload", this._onBeforeUnload), null == t$1 || t$1.removeEventListener("offline", this._onOffline), null == t$1 || t$1.removeEventListener("online", this._onOnline), null == t$1 || t$1.removeEventListener("visibilitychange", this._onVisibilityChange), this.clearBuffer(), clearInterval(this._fullSnapshotTimer), null === (e2 = this._removePageViewCaptureHook) || void 0 === e2 || e2.call(this), this._removePageViewCaptureHook = void 0, null === (i2 = this._removeEventTriggerCaptureHook) || void 0 === i2 || i2.call(this), this._removeEventTriggerCaptureHook = void 0, null === (r2 = this._onSessionIdListener) || void 0 === r2 || r2.call(this), this._onSessionIdListener = void 0, null === (n2 = this._samplingSessionListener) || void 0 === n2 || n2.call(this), this._samplingSessionListener = void 0, Lr.info("stopped"));
    }
    makeSamplingDecision(e2) {
      var t2, i2 = this.sessionId !== e2, r2 = this.sampleRate;
      if (M(r2)) {
        var n2 = this.isSampled, s2 = i2 || !A(n2), o2 = s2 ? Mr(e2, r2) : n2;
        s2 && (o2 ? this._reportStarted("sampled") : Lr.warn("Sample rate (".concat(r2, ") has determined that this sessionId (").concat(e2, ") will not be sent to the server.")), this._tryAddCustomEvent("samplingDecisionMade", { sampleRate: r2, isSampled: o2 })), null === (t2 = this.instance.persistence) || void 0 === t2 || t2.register({ [xe]: o2 });
      } else {
        var a2;
        null === (a2 = this.instance.persistence) || void 0 === a2 || a2.register({ [xe]: null });
      }
    }
    onRemoteConfig(e2) {
      var t2, i2, r2, n2, s2, o2;
      (this._tryAddCustomEvent("$remote_config_received", e2), this._persistRemoteConfig(e2), this._linkedFlag = (null === (t2 = e2.sessionRecording) || void 0 === t2 ? void 0 : t2.linkedFlag) || null, null !== (i2 = e2.sessionRecording) && void 0 !== i2 && i2.endpoint) && (this._endpoint = null === (o2 = e2.sessionRecording) || void 0 === o2 ? void 0 : o2.endpoint);
      if (this._setupSampling(), !O(this._linkedFlag) && !this._linkedFlagSeen) {
        var a2 = T(this._linkedFlag) ? this._linkedFlag : this._linkedFlag.flag, l2 = T(this._linkedFlag) ? null : this._linkedFlag.variant;
        this.instance.onFeatureFlags((e3, t3) => {
          var i3 = C(t3) && a2 in t3, r3 = l2 ? t3[a2] === l2 : i3;
          r3 && this._reportStarted("linked_flag_matched", { linkedFlag: a2, linkedVariant: l2 }), this._linkedFlagSeen = r3;
        });
      }
      null !== (r2 = e2.sessionRecording) && void 0 !== r2 && r2.urlTriggers && (this._urlTriggers = e2.sessionRecording.urlTriggers), null !== (n2 = e2.sessionRecording) && void 0 !== n2 && n2.urlBlocklist && (this._urlBlocklist = e2.sessionRecording.urlBlocklist), null !== (s2 = e2.sessionRecording) && void 0 !== s2 && s2.eventTriggers && (this._eventTriggers = e2.sessionRecording.eventTriggers), this.receivedDecide = true, this.startIfEnabledOrStop();
    }
    _setupSampling() {
      M(this.sampleRate) && O(this._samplingSessionListener) && (this._samplingSessionListener = this.sessionManager.onSessionId((e2) => {
        this.makeSamplingDecision(e2);
      }));
    }
    _persistRemoteConfig(e2) {
      if (this.instance.persistence) {
        var t2, i2 = this.instance.persistence, r2 = () => {
          var t3, r3, n2, s2, o2, a2, l2, u2, c2, d2 = null === (t3 = e2.sessionRecording) || void 0 === t3 ? void 0 : t3.sampleRate, h2 = O(d2) ? null : parseFloat(d2), p2 = null === (r3 = e2.sessionRecording) || void 0 === r3 ? void 0 : r3.minimumDurationMilliseconds;
          i2.register({ [ge]: !!e2.sessionRecording, [fe]: null === (n2 = e2.sessionRecording) || void 0 === n2 ? void 0 : n2.consoleLogRecordingEnabled, [me]: z({ capturePerformance: e2.capturePerformance }, null === (s2 = e2.sessionRecording) || void 0 === s2 ? void 0 : s2.networkPayloadCapture), [ye]: null === (o2 = e2.sessionRecording) || void 0 === o2 ? void 0 : o2.masking, [be]: { enabled: null === (a2 = e2.sessionRecording) || void 0 === a2 ? void 0 : a2.recordCanvas, fps: null === (l2 = e2.sessionRecording) || void 0 === l2 ? void 0 : l2.canvasFps, quality: null === (u2 = e2.sessionRecording) || void 0 === u2 ? void 0 : u2.canvasQuality }, [we]: h2, [Se]: F(p2) ? null : p2, [ke]: null === (c2 = e2.sessionRecording) || void 0 === c2 ? void 0 : c2.scriptConfig });
        };
        r2(), null === (t2 = this._persistDecideOnSessionListener) || void 0 === t2 || t2.call(this), this._persistDecideOnSessionListener = this.sessionManager.onSessionId(r2);
      }
    }
    log(e2) {
      var t2, i2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
      null === (t2 = this.instance.sessionRecording) || void 0 === t2 || t2.onRRwebEmit({ type: 6, data: { plugin: "rrweb/console@1", payload: { level: i2, trace: [], payload: [JSON.stringify(e2)] } }, timestamp: Date.now() });
    }
    _startCapture(e2) {
      if (!F(Object.assign) && !F(Array.from) && !(this._captureStarted || this.instance.config.disable_session_recording || this.instance.consent.isOptedOut())) {
        var t2, i2;
        if (this._captureStarted = true, this.sessionManager.checkAndGetSessionAndWindowId(), Dr()) this._onScriptLoaded();
        else null === (t2 = p.__PosthogExtensions__) || void 0 === t2 || null === (i2 = t2.loadExternalDependency) || void 0 === i2 || i2.call(t2, this.instance, this.scriptName, (e3) => {
          if (e3) return Lr.error("could not load recorder", e3);
          this._onScriptLoaded();
        });
        Lr.info("starting"), "active" === this.status && this._reportStarted(e2 || "recording_initialized");
      }
    }
    get scriptName() {
      var e2, t2, i2;
      return (null === (e2 = this.instance) || void 0 === e2 || null === (t2 = e2.persistence) || void 0 === t2 || null === (i2 = t2.get_property(ke)) || void 0 === i2 ? void 0 : i2.script) || "recorder";
    }
    isInteractiveEvent(e2) {
      var t2;
      return 3 === e2.type && -1 !== Nr.indexOf(null === (t2 = e2.data) || void 0 === t2 ? void 0 : t2.source);
    }
    _updateWindowAndSessionIds(e2) {
      var t2 = this.isInteractiveEvent(e2);
      t2 || this.isIdle || e2.timestamp - this._lastActivityTimestamp > this.sessionIdleThresholdMilliseconds && (this.isIdle = true, clearInterval(this._fullSnapshotTimer), this._tryAddCustomEvent("sessionIdle", { eventTimestamp: e2.timestamp, lastActivityTimestamp: this._lastActivityTimestamp, threshold: this.sessionIdleThresholdMilliseconds, bufferLength: this.buffer.data.length, bufferSize: this.buffer.size }), this._flushBuffer());
      var i2 = false;
      if (t2 && (this._lastActivityTimestamp = e2.timestamp, this.isIdle)) {
        var r2 = "unknown" === this.isIdle;
        this.isIdle = false, r2 || (this._tryAddCustomEvent("sessionNoLongerIdle", { reason: "user activity", type: e2.type }), i2 = true);
      }
      if (!this.isIdle) {
        var { windowId: n2, sessionId: s2 } = this.sessionManager.checkAndGetSessionAndWindowId(!t2, e2.timestamp), o2 = this.sessionId !== s2, a2 = this.windowId !== n2;
        this.windowId = n2, this.sessionId = s2, o2 || a2 ? (this.stopRecording(), this.startIfEnabledOrStop("session_id_changed")) : i2 && this._scheduleFullSnapshot();
      }
    }
    _tryRRWebMethod(e2) {
      try {
        return e2.rrwebMethod(), true;
      } catch (t2) {
        return this.queuedRRWebEvents.length < 10 ? this.queuedRRWebEvents.push({ enqueuedAt: e2.enqueuedAt || Date.now(), attempt: e2.attempt++, rrwebMethod: e2.rrwebMethod }) : Lr.warn("could not emit queued rrweb event.", t2, e2), false;
      }
    }
    _tryAddCustomEvent(e2, t2) {
      return this._tryRRWebMethod(Br(() => Dr().addCustomEvent(e2, t2)));
    }
    _tryTakeFullSnapshot() {
      return this._tryRRWebMethod(Br(() => Dr().takeFullSnapshot()));
    }
    _onScriptLoaded() {
      var e2, t2, i2, r2, n2 = { blockClass: "ph-no-capture", blockSelector: void 0, ignoreClass: "ph-ignore-input", maskTextClass: "ph-mask", maskTextSelector: void 0, maskTextFn: void 0, maskAllInputs: true, maskInputOptions: { password: true }, maskInputFn: void 0, slimDOMOptions: {}, collectFonts: false, inlineStylesheet: true, recordCrossOriginIframes: false }, s2 = this.instance.config.session_recording;
      for (var [o2, a2] of Object.entries(s2 || {})) o2 in n2 && ("maskInputOptions" === o2 ? n2.maskInputOptions = z({ password: true }, a2) : n2[o2] = a2);
      (this.canvasRecording && this.canvasRecording.enabled && (n2.recordCanvas = true, n2.sampling = { canvas: this.canvasRecording.fps }, n2.dataURLOptions = { type: "image/webp", quality: this.canvasRecording.quality }), this.masking) && (n2.maskAllInputs = null === (t2 = this.masking.maskAllInputs) || void 0 === t2 || t2, n2.maskTextSelector = null !== (i2 = this.masking.maskTextSelector) && void 0 !== i2 ? i2 : void 0, n2.blockSelector = null !== (r2 = this.masking.blockSelector) && void 0 !== r2 ? r2 : void 0);
      var l2 = Dr();
      if (l2) {
        this.mutationRateLimiter = null !== (e2 = this.mutationRateLimiter) && void 0 !== e2 ? e2 : new Yi(l2, { refillRate: this.instance.config.session_recording.__mutationRateLimiterRefillRate, bucketSize: this.instance.config.session_recording.__mutationRateLimiterBucketSize, onBlockedNode: (e3, t3) => {
          var i3 = "Too many mutations on node '".concat(e3, "'. Rate limiting. This could be due to SVG animations or something similar");
          Lr.info(i3, { node: t3 }), this.log(Ar + " " + i3, "warn");
        } });
        var u2 = this._gatherRRWebPlugins();
        this.stopRrweb = l2(z({ emit: (e3) => {
          this.onRRwebEmit(e3);
        }, plugins: u2 }, n2)), this._lastActivityTimestamp = Date.now(), this.isIdle = A(this.isIdle) ? this.isIdle : "unknown", this._tryAddCustomEvent("$session_options", { sessionRecordingOptions: n2, activePlugins: u2.map((e3) => null == e3 ? void 0 : e3.name) }), this._tryAddCustomEvent("$posthog_config", { config: this.instance.config });
      } else Lr.error("onScriptLoaded was called but rrwebRecord is not available. This indicates something has gone wrong.");
    }
    _scheduleFullSnapshot() {
      if (this._fullSnapshotTimer && clearInterval(this._fullSnapshotTimer), true !== this.isIdle) {
        var e2 = this.fullSnapshotIntervalMillis;
        e2 && (this._fullSnapshotTimer = setInterval(() => {
          this._tryTakeFullSnapshot();
        }, e2));
      }
    }
    _gatherRRWebPlugins() {
      var e2, t2, i2, r2, n2 = [], s2 = null === (e2 = p.__PosthogExtensions__) || void 0 === e2 || null === (t2 = e2.rrwebPlugins) || void 0 === t2 ? void 0 : t2.getRecordConsolePlugin;
      s2 && this.isConsoleLogCaptureEnabled && n2.push(s2());
      var o2 = null === (i2 = p.__PosthogExtensions__) || void 0 === i2 || null === (r2 = i2.rrwebPlugins) || void 0 === r2 ? void 0 : r2.getRecordNetworkPlugin;
      this.networkPayloadCapture && I(o2) && (!wt.includes(location.hostname) || this._forceAllowLocalhostNetworkCapture ? n2.push(o2(Gi(this.instance.config, this.networkPayloadCapture))) : Lr.info("NetworkCapture not started because we are on localhost."));
      return n2;
    }
    onRRwebEmit(e2) {
      var t2;
      if (this._processQueuedEvents(), e2 && C(e2)) {
        if (e2.type === Di.Meta) {
          var i2 = this._maskUrl(e2.data.href);
          if (this._lastHref = i2, !i2) return;
          e2.data.href = i2;
        } else this._pageViewFallBack();
        if (this._checkUrlTriggerConditions(), !this._urlBlocked || function(e3) {
          return e3.type === Di.Custom && "recording paused" === e3.data.tag;
        }(e2)) {
          e2.type === Di.FullSnapshot && this._scheduleFullSnapshot(), e2.type === Di.FullSnapshot && "trigger_pending" === this.triggerStatus && this.clearBuffer();
          var r2 = this.mutationRateLimiter ? this.mutationRateLimiter.throttleMutations(e2) : e2;
          if (r2) {
            var n2 = function(e3) {
              var t3 = e3;
              if (t3 && C(t3) && 6 === t3.type && C(t3.data) && "rrweb/console@1" === t3.data.plugin) {
                t3.data.payload.payload.length > 10 && (t3.data.payload.payload = t3.data.payload.payload.slice(0, 10), t3.data.payload.payload.push("...[truncated]"));
                for (var i3 = [], r3 = 0; r3 < t3.data.payload.payload.length; r3++) t3.data.payload.payload[r3] && t3.data.payload.payload[r3].length > 2e3 ? i3.push(t3.data.payload.payload[r3].slice(0, 2e3) + "...[truncated]") : i3.push(t3.data.payload.payload[r3]);
                return t3.data.payload.payload = i3, e3;
              }
              return e3;
            }(r2);
            if (this._updateWindowAndSessionIds(n2), true !== this.isIdle || jr(n2)) {
              if (jr(n2)) {
                var s2 = n2.data.payload;
                if (s2) {
                  var o2 = s2.lastActivityTimestamp, a2 = s2.threshold;
                  n2.timestamp = o2 + a2;
                }
              }
              var l2 = null === (t2 = this.instance.config.session_recording.compress_events) || void 0 === t2 || t2 ? function(e3) {
                if (Ai(e3) < 1024) return e3;
                try {
                  if (e3.type === Di.FullSnapshot) return z(z({}, e3), {}, { data: Hr(e3.data), cv: "2024-10" });
                  if (e3.type === Di.IncrementalSnapshot && e3.data.source === qi.Mutation) return z(z({}, e3), {}, { cv: "2024-10", data: z(z({}, e3.data), {}, { texts: Hr(e3.data.texts), attributes: Hr(e3.data.attributes), removes: Hr(e3.data.removes), adds: Hr(e3.data.adds) }) });
                  if (e3.type === Di.IncrementalSnapshot && e3.data.source === qi.StyleSheetRule) return z(z({}, e3), {}, { cv: "2024-10", data: z(z({}, e3.data), {}, { adds: e3.data.adds ? Hr(e3.data.adds) : void 0, removes: e3.data.removes ? Hr(e3.data.removes) : void 0 }) });
                } catch (e4) {
                  Lr.error("could not compress event - will use uncompressed event", e4);
                }
                return e3;
              }(n2) : n2, u2 = { $snapshot_bytes: Ai(l2), $snapshot_data: l2, $session_id: this.sessionId, $window_id: this.windowId };
              "disabled" !== this.status ? this._captureSnapshotBuffered(u2) : this.clearBuffer();
            }
          }
        }
      }
    }
    _pageViewFallBack() {
      if (!this.instance.config.capture_pageview && t$1) {
        var e2 = this._maskUrl(t$1.location.href);
        this._lastHref !== e2 && (this._tryAddCustomEvent("$url_changed", { href: e2 }), this._lastHref = e2);
      }
    }
    _processQueuedEvents() {
      if (this.queuedRRWebEvents.length) {
        var e2 = [...this.queuedRRWebEvents];
        this.queuedRRWebEvents = [], e2.forEach((e3) => {
          Date.now() - e3.enqueuedAt <= 2e3 && this._tryRRWebMethod(e3);
        });
      }
    }
    _maskUrl(e2) {
      var t2 = this.instance.config.session_recording;
      if (t2.maskNetworkRequestFn) {
        var i2, r2 = { url: e2 };
        return null === (i2 = r2 = t2.maskNetworkRequestFn(r2)) || void 0 === i2 ? void 0 : i2.url;
      }
      return e2;
    }
    clearBuffer() {
      return this.buffer = { size: 0, data: [], sessionId: this.sessionId, windowId: this.windowId }, this.buffer;
    }
    _flushBuffer() {
      this.flushBufferTimer && (clearTimeout(this.flushBufferTimer), this.flushBufferTimer = void 0);
      var e2 = this.minimumDuration, t2 = this.sessionDuration, i2 = M(t2) && t2 >= 0, r2 = M(e2) && i2 && t2 < e2;
      if ("buffering" === this.status || "paused" === this.status || "disabled" === this.status || r2) return this.flushBufferTimer = setTimeout(() => {
        this._flushBuffer();
      }, 2e3), this.buffer;
      this.buffer.data.length > 0 && Li(this.buffer).forEach((e3) => {
        this._captureSnapshot({ $snapshot_bytes: e3.size, $snapshot_data: e3.data, $session_id: e3.sessionId, $window_id: e3.windowId, $lib: "web", $lib_version: _.LIB_VERSION });
      });
      return this.clearBuffer();
    }
    _captureSnapshotBuffered(e2) {
      var t2, i2 = 2 + ((null === (t2 = this.buffer) || void 0 === t2 ? void 0 : t2.data.length) || 0);
      !this.isIdle && (this.buffer.size + e2.$snapshot_bytes + i2 > 943718.4 || this.buffer.sessionId !== this.sessionId) && (this.buffer = this._flushBuffer()), this.buffer.size += e2.$snapshot_bytes, this.buffer.data.push(e2.$snapshot_data), this.flushBufferTimer || this.isIdle || (this.flushBufferTimer = setTimeout(() => {
        this._flushBuffer();
      }, 2e3));
    }
    _captureSnapshot(e2) {
      this.instance.capture("$snapshot", e2, { _url: this.instance.requestRouter.endpointFor("api", this._endpoint), _noTruncate: true, _batchKey: "recordings", skip_client_rate_limiting: true });
    }
    _checkUrlTriggerConditions() {
      if (void 0 !== t$1 && t$1.location.href) {
        var e2 = t$1.location.href, i2 = this._urlBlocked, r2 = Ur(e2, this._urlBlocklist);
        r2 && !i2 ? this._pauseRecording() : !r2 && i2 && this._resumeRecording(), Ur(e2, this._urlTriggers) && this._activateTrigger("url");
      }
    }
    _activateTrigger(e2) {
      var t2, i2;
      "trigger_pending" === this.triggerStatus && (null === (t2 = this.instance) || void 0 === t2 || null === (i2 = t2.persistence) || void 0 === i2 || i2.register({ ["url" === e2 ? Ie : Ce]: this.sessionId }), this._flushBuffer(), this._reportStarted(e2 + "_trigger_matched"));
    }
    _pauseRecording() {
      this._urlBlocked || (this._urlBlocked = true, clearInterval(this._fullSnapshotTimer), Lr.info("recording paused due to URL blocker"), this._tryAddCustomEvent("recording paused", { reason: "url blocker" }));
    }
    _resumeRecording() {
      this._urlBlocked && (this._urlBlocked = false, this._tryTakeFullSnapshot(), this._scheduleFullSnapshot(), this._tryAddCustomEvent("recording resumed", { reason: "left blocked url" }), Lr.info("recording resumed"));
    }
    _addEventTriggerListener() {
      0 !== this._eventTriggers.length && O(this._removeEventTriggerCaptureHook) && (this._removeEventTriggerCaptureHook = this.instance.on("eventCaptured", (e2) => {
        try {
          this._eventTriggers.includes(e2.event) && this._activateTrigger("event");
        } catch (e3) {
          Lr.error("Could not activate event trigger", e3);
        }
      }));
    }
    overrideLinkedFlag() {
      this._linkedFlagSeen = true, this._tryTakeFullSnapshot(), this._reportStarted("linked_flag_overridden");
    }
    overrideSampling() {
      var e2;
      null === (e2 = this.instance.persistence) || void 0 === e2 || e2.register({ [xe]: true }), this._tryTakeFullSnapshot(), this._reportStarted("sampling_overridden");
    }
    overrideTrigger(e2) {
      this._activateTrigger(e2);
    }
    _reportStarted(e2, t2) {
      this.instance.register_for_session({ $session_recording_start_reason: e2 }), Lr.info(e2.replace("_", " "), t2), m(["recording_initialized", "session_id_changed"], e2) || this._tryAddCustomEvent(e2, t2);
    }
  }
  var Wr = B("[SegmentIntegration]");
  function Vr(e2, t2) {
    var i2 = e2.config.segment;
    if (!i2) return t2();
    !function(e3, t3) {
      var i3 = e3.config.segment;
      if (!i3) return t3();
      var r2 = (i4) => {
        var r3 = () => i4.anonymousId() || Nt();
        e3.config.get_device_id = r3, i4.id() && (e3.register({ distinct_id: i4.id(), $device_id: r3() }), e3.persistence.set_property(Le, "identified")), t3();
      }, n2 = i3.user();
      "then" in n2 && I(n2.then) ? n2.then((e4) => r2(e4)) : r2(n2);
    }(e2, () => {
      i2.register(((e3) => {
        Promise && Promise.resolve || Wr.warn("This browser does not have Promise support, and can not use the segment integration");
        var t3 = (t4, i3) => {
          var r2;
          if (!i3) return t4;
          t4.event.userId || t4.event.anonymousId === e3.get_distinct_id() || (Wr.info("No userId set, resetting PostHog"), e3.reset()), t4.event.userId && t4.event.userId !== e3.get_distinct_id() && (Wr.info("UserId set, identifying with PostHog"), e3.identify(t4.event.userId));
          var n2 = e3._calculate_event_properties(i3, null !== (r2 = t4.event.properties) && void 0 !== r2 ? r2 : {}, /* @__PURE__ */ new Date());
          return t4.event.properties = Object.assign({}, n2, t4.event.properties), t4;
        };
        return { name: "PostHog JS", type: "enrichment", version: "1.0.0", isLoaded: () => true, load: () => Promise.resolve(), track: (e4) => t3(e4, e4.event.event), page: (e4) => t3(e4, "$pageview"), identify: (e4) => t3(e4, "$identify"), screen: (e4) => t3(e4, "$screen") };
      })(e2)).then(() => {
        t2();
      });
    });
  }
  var Gr = "posthog-js";
  function Jr(e2) {
    var { organization: t2, projectId: i2, prefix: r2, severityAllowList: n2 = ["error"] } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
    return (s2) => {
      var o2, a2, l2, u2, c2;
      if (!("*" === n2 || n2.includes(s2.level)) || !e2.__loaded) return s2;
      s2.tags || (s2.tags = {});
      var d2 = e2.requestRouter.endpointFor("ui", "/project/".concat(e2.config.token, "/person/").concat(e2.get_distinct_id()));
      s2.tags["PostHog Person URL"] = d2, e2.sessionRecordingStarted() && (s2.tags["PostHog Recording URL"] = e2.get_session_replay_url({ withTimestamp: true }));
      var h2 = (null === (o2 = s2.exception) || void 0 === o2 ? void 0 : o2.values) || [], p2 = h2.map((e3) => z(z({}, e3), {}, { stacktrace: e3.stacktrace ? z(z({}, e3.stacktrace), {}, { type: "raw", frames: (e3.stacktrace.frames || []).map((e4) => z(z({}, e4), {}, { platform: "web:javascript" })) }) : void 0 })), _2 = { $exception_message: (null === (a2 = h2[0]) || void 0 === a2 ? void 0 : a2.value) || s2.message, $exception_type: null === (l2 = h2[0]) || void 0 === l2 ? void 0 : l2.type, $exception_personURL: d2, $exception_level: s2.level, $exception_list: p2, $sentry_event_id: s2.event_id, $sentry_exception: s2.exception, $sentry_exception_message: (null === (u2 = h2[0]) || void 0 === u2 ? void 0 : u2.value) || s2.message, $sentry_exception_type: null === (c2 = h2[0]) || void 0 === c2 ? void 0 : c2.type, $sentry_tags: s2.tags };
      return t2 && i2 && (_2.$sentry_url = (r2 || "https://sentry.io/organizations/") + t2 + "/issues/?project=" + i2 + "&query=" + s2.event_id), e2.exceptions.sendExceptionEvent(_2), s2;
    };
  }
  class Yr {
    constructor(e2, t2, i2, r2, n2) {
      this.name = Gr, this.setupOnce = function(s2) {
        s2(Jr(e2, { organization: t2, projectId: i2, prefix: r2, severityAllowList: n2 }));
      };
    }
  }
  var Kr, Xr = null != t$1 && t$1.location ? It(t$1.location.hash, "__posthog") || It(location.hash, "state") : null, Qr = "_postHogToolbarParams", Zr = B("[Toolbar]");
  !function(e2) {
    e2[e2.UNINITIALIZED = 0] = "UNINITIALIZED", e2[e2.LOADING = 1] = "LOADING", e2[e2.LOADED = 2] = "LOADED";
  }(Kr || (Kr = {}));
  class en {
    constructor(e2) {
      this.instance = e2;
    }
    setToolbarState(e2) {
      p.ph_toolbar_state = e2;
    }
    getToolbarState() {
      var e2;
      return null !== (e2 = p.ph_toolbar_state) && void 0 !== e2 ? e2 : Kr.UNINITIALIZED;
    }
    maybeLoadToolbar() {
      var e2, i2, r2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0, n2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0, s2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
      if (!t$1 || !a$1) return false;
      r2 = null !== (e2 = r2) && void 0 !== e2 ? e2 : t$1.location, s2 = null !== (i2 = s2) && void 0 !== i2 ? i2 : t$1.history;
      try {
        if (!n2) {
          try {
            t$1.localStorage.setItem("test", "test"), t$1.localStorage.removeItem("test");
          } catch (e3) {
            return false;
          }
          n2 = null == t$1 ? void 0 : t$1.localStorage;
        }
        var o2, l2 = Xr || It(r2.hash, "__posthog") || It(r2.hash, "state"), u2 = l2 ? Z(() => JSON.parse(atob(decodeURIComponent(l2)))) || Z(() => JSON.parse(decodeURIComponent(l2))) : null;
        return u2 && "ph_authorize" === u2.action ? ((o2 = u2).source = "url", o2 && Object.keys(o2).length > 0 && (u2.desiredHash ? r2.hash = u2.desiredHash : s2 ? s2.replaceState(s2.state, "", r2.pathname + r2.search) : r2.hash = "")) : ((o2 = JSON.parse(n2.getItem(Qr) || "{}")).source = "localstorage", delete o2.userIntent), !(!o2.token || this.instance.config.token !== o2.token) && (this.loadToolbar(o2), true);
      } catch (e3) {
        return false;
      }
    }
    _callLoadToolbar(e2) {
      var t2 = p.ph_load_toolbar || p.ph_load_editor;
      !O(t2) && I(t2) ? t2(e2, this.instance) : Zr.warn("No toolbar load function found");
    }
    loadToolbar(e2) {
      var i2 = !(null == a$1 || !a$1.getElementById(Ue));
      if (!t$1 || i2) return false;
      var r2 = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics, n2 = z(z({ token: this.instance.config.token }, e2), {}, { apiURL: this.instance.requestRouter.endpointFor("ui") }, r2 ? { instrument: false } : {});
      if (t$1.localStorage.setItem(Qr, JSON.stringify(z(z({}, n2), {}, { source: void 0 }))), this.getToolbarState() === Kr.LOADED) this._callLoadToolbar(n2);
      else if (this.getToolbarState() === Kr.UNINITIALIZED) {
        var s2, o2;
        this.setToolbarState(Kr.LOADING), null === (s2 = p.__PosthogExtensions__) || void 0 === s2 || null === (o2 = s2.loadExternalDependency) || void 0 === o2 || o2.call(s2, this.instance, "toolbar", (e3) => {
          if (e3) return Zr.error("[Toolbar] Failed to load", e3), void this.setToolbarState(Kr.UNINITIALIZED);
          this.setToolbarState(Kr.LOADED), this._callLoadToolbar(n2);
        }), oe(t$1, "turbolinks:load", () => {
          this.setToolbarState(Kr.UNINITIALIZED), this.loadToolbar(n2);
        });
      }
      return true;
    }
    _loadEditor(e2) {
      return this.loadToolbar(e2);
    }
    maybeLoadEditor() {
      var e2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0, t2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0, i2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
      return this.maybeLoadToolbar(e2, t2, i2);
    }
  }
  var tn = B("[TracingHeaders]");
  class rn {
    constructor(e2) {
      W(this, "_restoreXHRPatch", void 0), W(this, "_restoreFetchPatch", void 0), W(this, "_startCapturing", () => {
        var e3, t2, i2, r2;
        F(this._restoreXHRPatch) && (null === (e3 = p.__PosthogExtensions__) || void 0 === e3 || null === (t2 = e3.tracingHeadersPatchFns) || void 0 === t2 || t2._patchXHR(this.instance.sessionManager));
        F(this._restoreFetchPatch) && (null === (i2 = p.__PosthogExtensions__) || void 0 === i2 || null === (r2 = i2.tracingHeadersPatchFns) || void 0 === r2 || r2._patchFetch(this.instance.sessionManager));
      }), this.instance = e2;
    }
    _loadScript(e2) {
      var t2, i2, r2;
      null !== (t2 = p.__PosthogExtensions__) && void 0 !== t2 && t2.tracingHeadersPatchFns && e2(), null === (i2 = p.__PosthogExtensions__) || void 0 === i2 || null === (r2 = i2.loadExternalDependency) || void 0 === r2 || r2.call(i2, this.instance, "tracing-headers", (t3) => {
        if (t3) return tn.error("failed to load script", t3);
        e2();
      });
    }
    startIfEnabledOrStop() {
      var e2, t2;
      this.instance.config.__add_tracing_headers ? this._loadScript(this._startCapturing) : (null === (e2 = this._restoreXHRPatch) || void 0 === e2 || e2.call(this), null === (t2 = this._restoreFetchPatch) || void 0 === t2 || t2.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0);
    }
  }
  var nn = B("[Web Vitals]"), sn = 9e5;
  class on {
    constructor(e2) {
      var t2;
      W(this, "_enabledServerSide", false), W(this, "_initialized", false), W(this, "buffer", { url: void 0, metrics: [], firstMetricTimestamp: void 0 }), W(this, "_flushToCapture", () => {
        clearTimeout(this._delayedFlushTimer), 0 !== this.buffer.metrics.length && (this.instance.capture("$web_vitals", this.buffer.metrics.reduce((e3, t3) => z(z({}, e3), {}, { ["$web_vitals_".concat(t3.name, "_event")]: z({}, t3), ["$web_vitals_".concat(t3.name, "_value")]: t3.value }), {})), this.buffer = { url: void 0, metrics: [], firstMetricTimestamp: void 0 });
      }), W(this, "_addToBuffer", (e3) => {
        var t3, i2 = null === (t3 = this.instance.sessionManager) || void 0 === t3 ? void 0 : t3.checkAndGetSessionAndWindowId(true);
        if (F(i2)) nn.error("Could not read session ID. Dropping metrics!");
        else {
          this.buffer = this.buffer || { url: void 0, metrics: [], firstMetricTimestamp: void 0 };
          var r2 = this._currentURL();
          if (!F(r2)) if (O(null == e3 ? void 0 : e3.name) || O(null == e3 ? void 0 : e3.value)) nn.error("Invalid metric received", e3);
          else if (this._maxAllowedValue && e3.value >= this._maxAllowedValue) nn.error("Ignoring metric with value >= " + this._maxAllowedValue, e3);
          else this.buffer.url !== r2 && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), F(this.buffer.url) && (this.buffer.url = r2), this.buffer.firstMetricTimestamp = F(this.buffer.firstMetricTimestamp) ? Date.now() : this.buffer.firstMetricTimestamp, e3.attribution && e3.attribution.interactionTargetElement && (e3.attribution.interactionTargetElement = void 0), this.buffer.metrics.push(z(z({}, e3), {}, { $current_url: r2, $session_id: i2.sessionId, $window_id: i2.windowId, timestamp: Date.now() })), this.buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture();
        }
      }), W(this, "_startCapturing", () => {
        var e3, t3, i2, r2, n2 = p.__PosthogExtensions__;
        F(n2) || F(n2.postHogWebVitalsCallbacks) || ({ onLCP: e3, onCLS: t3, onFCP: i2, onINP: r2 } = n2.postHogWebVitalsCallbacks), e3 && t3 && i2 && r2 ? (this.allowedMetrics.indexOf("LCP") > -1 && e3(this._addToBuffer.bind(this)), this.allowedMetrics.indexOf("CLS") > -1 && t3(this._addToBuffer.bind(this)), this.allowedMetrics.indexOf("FCP") > -1 && i2(this._addToBuffer.bind(this)), this.allowedMetrics.indexOf("INP") > -1 && r2(this._addToBuffer.bind(this)), this._initialized = true) : nn.error("web vitals callbacks not loaded - not starting");
      }), this.instance = e2, this._enabledServerSide = !(null === (t2 = this.instance.persistence) || void 0 === t2 || !t2.props[pe]), this.startIfEnabled();
    }
    get allowedMetrics() {
      var e2, t2, i2 = C(this.instance.config.capture_performance) ? null === (e2 = this.instance.config.capture_performance) || void 0 === e2 ? void 0 : e2.web_vitals_allowed_metrics : void 0;
      return F(i2) ? (null === (t2 = this.instance.persistence) || void 0 === t2 ? void 0 : t2.props[ve]) || ["CLS", "FCP", "INP", "LCP"] : i2;
    }
    get flushToCaptureTimeoutMs() {
      return (C(this.instance.config.capture_performance) ? this.instance.config.capture_performance.web_vitals_delayed_flush_ms : void 0) || 5e3;
    }
    get _maxAllowedValue() {
      var e2 = C(this.instance.config.capture_performance) && M(this.instance.config.capture_performance.__web_vitals_max_value) ? this.instance.config.capture_performance.__web_vitals_max_value : sn;
      return 0 < e2 && e2 <= 6e4 ? sn : e2;
    }
    get isEnabled() {
      var e2 = C(this.instance.config.capture_performance) ? this.instance.config.capture_performance.web_vitals : void 0;
      return A(e2) ? e2 : this._enabledServerSide;
    }
    startIfEnabled() {
      this.isEnabled && !this._initialized && (nn.info("enabled, starting..."), this.loadScript(this._startCapturing));
    }
    onRemoteConfig(e2) {
      var t2 = C(e2.capturePerformance) && !!e2.capturePerformance.web_vitals, i2 = C(e2.capturePerformance) ? e2.capturePerformance.web_vitals_allowed_metrics : void 0;
      this.instance.persistence && (this.instance.persistence.register({ [pe]: t2 }), this.instance.persistence.register({ [ve]: i2 })), this._enabledServerSide = t2, this.startIfEnabled();
    }
    loadScript(e2) {
      var t2, i2, r2;
      null !== (t2 = p.__PosthogExtensions__) && void 0 !== t2 && t2.postHogWebVitalsCallbacks && e2(), null === (i2 = p.__PosthogExtensions__) || void 0 === i2 || null === (r2 = i2.loadExternalDependency) || void 0 === r2 || r2.call(i2, this.instance, "web-vitals", (t3) => {
        t3 ? nn.error("failed to load script", t3) : e2();
      });
    }
    _currentURL() {
      var e2 = t$1 ? t$1.location.href : void 0;
      return e2 || nn.error("Could not determine current URL"), e2;
    }
  }
  var an = B("[Heatmaps]");
  function ln(e2) {
    return C(e2) && "clientX" in e2 && "clientY" in e2 && M(e2.clientX) && M(e2.clientY);
  }
  class un {
    constructor(e2) {
      var t2;
      W(this, "rageclicks", new bt()), W(this, "_enabledServerSide", false), W(this, "_initialized", false), W(this, "_flushInterval", null), this.instance = e2, this._enabledServerSide = !(null === (t2 = this.instance.persistence) || void 0 === t2 || !t2.props[de]);
    }
    get flushIntervalMilliseconds() {
      var e2 = 5e3;
      return C(this.instance.config.capture_heatmaps) && this.instance.config.capture_heatmaps.flush_interval_milliseconds && (e2 = this.instance.config.capture_heatmaps.flush_interval_milliseconds), e2;
    }
    get isEnabled() {
      return F(this.instance.config.capture_heatmaps) ? F(this.instance.config.enable_heatmaps) ? this._enabledServerSide : this.instance.config.enable_heatmaps : false !== this.instance.config.capture_heatmaps;
    }
    startIfEnabled() {
      if (this.isEnabled) {
        if (this._initialized) return;
        an.info("starting..."), this._setupListeners(), this._flushInterval = setInterval(this.flush.bind(this), this.flushIntervalMilliseconds);
      } else {
        var e2, t2;
        clearInterval(null !== (e2 = this._flushInterval) && void 0 !== e2 ? e2 : void 0), null === (t2 = this.deadClicksCapture) || void 0 === t2 || t2.stop(), this.getAndClearBuffer();
      }
    }
    onRemoteConfig(e2) {
      var t2 = !!e2.heatmaps;
      this.instance.persistence && this.instance.persistence.register({ [de]: t2 }), this._enabledServerSide = t2, this.startIfEnabled();
    }
    getAndClearBuffer() {
      var e2 = this.buffer;
      return this.buffer = void 0, e2;
    }
    _onDeadClick(e2) {
      this._onClick(e2.originalEvent, "deadclick");
    }
    _setupListeners() {
      t$1 && a$1 && (oe(t$1, "beforeunload", this.flush.bind(this)), oe(a$1, "click", (e2) => this._onClick(e2 || (null == t$1 ? void 0 : t$1.event)), { capture: true }), oe(a$1, "mousemove", (e2) => this._onMouseMove(e2 || (null == t$1 ? void 0 : t$1.event)), { capture: true }), this.deadClicksCapture = new si(this.instance, ri, this._onDeadClick.bind(this)), this.deadClicksCapture.startIfEnabled(), this._initialized = true);
    }
    _getProperties(e2, i2) {
      var r2 = this.instance.scrollManager.scrollY(), n2 = this.instance.scrollManager.scrollX(), s2 = this.instance.scrollManager.scrollElement(), o2 = function(e3, i3, r3) {
        for (var n3 = e3; n3 && Ge(n3) && !Je(n3, "body"); ) {
          if (n3 === r3) return false;
          if (m(i3, null == t$1 ? void 0 : t$1.getComputedStyle(n3).position)) return true;
          n3 = nt(n3);
        }
        return false;
      }(it(e2), ["fixed", "sticky"], s2);
      return { x: e2.clientX + (o2 ? 0 : n2), y: e2.clientY + (o2 ? 0 : r2), target_fixed: o2, type: i2 };
    }
    _onClick(e2) {
      var t2, i2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
      if (!Ve(e2.target) && ln(e2)) {
        var r2 = this._getProperties(e2, i2);
        null !== (t2 = this.rageclicks) && void 0 !== t2 && t2.isRageClick(e2.clientX, e2.clientY, (/* @__PURE__ */ new Date()).getTime()) && this._capture(z(z({}, r2), {}, { type: "rageclick" })), this._capture(r2);
      }
    }
    _onMouseMove(e2) {
      !Ve(e2.target) && ln(e2) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout(() => {
        this._capture(this._getProperties(e2, "mousemove"));
      }, 500));
    }
    _capture(e2) {
      if (t$1) {
        var i2 = t$1.location.href;
        this.buffer = this.buffer || {}, this.buffer[i2] || (this.buffer[i2] = []), this.buffer[i2].push(e2);
      }
    }
    flush() {
      this.buffer && !P(this.buffer) && this.instance.capture("$$heatmap", { $heatmap_data: this.getAndClearBuffer() });
    }
  }
  class cn {
    constructor(e2) {
      this._instance = e2;
    }
    doPageView(e2, i2) {
      var r2, n2 = this._previousPageViewProperties(e2, i2);
      return this._currentPageview = { pathname: null !== (r2 = null == t$1 ? void 0 : t$1.location.pathname) && void 0 !== r2 ? r2 : "", pageViewId: i2, timestamp: e2 }, this._instance.scrollManager.resetContext(), n2;
    }
    doPageLeave(e2) {
      var t2;
      return this._previousPageViewProperties(e2, null === (t2 = this._currentPageview) || void 0 === t2 ? void 0 : t2.pageViewId);
    }
    doEvent() {
      var e2;
      return { $pageview_id: null === (e2 = this._currentPageview) || void 0 === e2 ? void 0 : e2.pageViewId };
    }
    _previousPageViewProperties(e2, t2) {
      var i2 = this._currentPageview;
      if (!i2) return { $pageview_id: t2 };
      var r2 = { $pageview_id: t2, $prev_pageview_id: i2.pageViewId }, n2 = this._instance.scrollManager.getContext();
      if (n2 && !this._instance.config.disable_scroll_properties) {
        var { maxScrollHeight: s2, lastScrollY: o2, maxScrollY: a2, maxContentHeight: l2, lastContentY: u2, maxContentY: c2 } = n2;
        if (!(F(s2) || F(o2) || F(a2) || F(l2) || F(u2) || F(c2))) {
          s2 = Math.ceil(s2), o2 = Math.ceil(o2), a2 = Math.ceil(a2), l2 = Math.ceil(l2), u2 = Math.ceil(u2), c2 = Math.ceil(c2);
          var d2 = s2 <= 1 ? 1 : Ji(o2 / s2, 0, 1), h2 = s2 <= 1 ? 1 : Ji(a2 / s2, 0, 1), p2 = l2 <= 1 ? 1 : Ji(u2 / l2, 0, 1), _2 = l2 <= 1 ? 1 : Ji(c2 / l2, 0, 1);
          r2 = K(r2, { $prev_pageview_last_scroll: o2, $prev_pageview_last_scroll_percentage: d2, $prev_pageview_max_scroll: a2, $prev_pageview_max_scroll_percentage: h2, $prev_pageview_last_content: u2, $prev_pageview_last_content_percentage: p2, $prev_pageview_max_content: c2, $prev_pageview_max_content_percentage: _2 });
        }
      }
      return i2.pathname && (r2.$prev_pageview_pathname = i2.pathname), i2.timestamp && (r2.$prev_pageview_duration = (e2.getTime() - i2.timestamp.getTime()) / 1e3), r2;
    }
  }
  class dn {
    constructor(e2) {
      this.instance = e2;
    }
    sendExceptionEvent(e2) {
      this.instance.capture("$exception", e2, { _noTruncate: true, _batchKey: "exceptionEvent" });
    }
  }
  var hn = "Mobile", pn = "iOS", _n = "Android", vn = "Tablet", gn = _n + " " + vn, fn = "iPad", mn = "Apple", yn = mn + " Watch", bn = "Safari", wn = "BlackBerry", Sn = "Samsung", kn = Sn + "Browser", En = Sn + " Internet", xn = "Chrome", In = xn + " OS", Cn = xn + " " + pn, Pn = "Internet Explorer", Fn = Pn + " " + hn, Tn = "Opera", Rn = Tn + " Mini", $n = "Edge", On = "Microsoft " + $n, Mn = "Firefox", An = Mn + " " + pn, Ln = "Nintendo", Dn = "PlayStation", qn = "Xbox", Nn = _n + " " + hn, Bn = hn + " " + bn, Hn = "Windows", jn = Hn + " Phone", Un = "Nokia", zn = "Ouya", Wn = "Generic", Vn = Wn + " " + hn.toLowerCase(), Gn = Wn + " " + vn.toLowerCase(), Jn = "Konqueror", Yn = "(\\d+(\\.\\d+)?)", Kn = new RegExp("Version/" + Yn), Xn = new RegExp(qn, "i"), Qn = new RegExp(Dn + " \\w+", "i"), Zn = new RegExp(Ln + " \\w+", "i"), es = new RegExp(wn + "|PlayBook|BB10", "i"), ts = { "NT3.51": "NT 3.11", "NT4.0": "NT 4.0", "5.0": "2000", 5.1: "XP", 5.2: "XP", "6.0": "Vista", 6.1: "7", 6.2: "8", 6.3: "8.1", 6.4: "10", "10.0": "10" };
  var is, rs = (e2, t2) => t2 && m(t2, mn) || function(e3) {
    return m(e3, bn) && !m(e3, xn) && !m(e3, _n);
  }(e2), ns = function(e2, t2) {
    return t2 = t2 || "", m(e2, " OPR/") && m(e2, "Mini") ? Rn : m(e2, " OPR/") ? Tn : es.test(e2) ? wn : m(e2, "IE" + hn) || m(e2, "WPDesktop") ? Fn : m(e2, kn) ? En : m(e2, $n) || m(e2, "Edg/") ? On : m(e2, "FBIOS") ? "Facebook " + hn : m(e2, "UCWEB") || m(e2, "UCBrowser") ? "UC Browser" : m(e2, "CriOS") ? Cn : m(e2, "CrMo") || m(e2, xn) ? xn : m(e2, _n) && m(e2, bn) ? Nn : m(e2, "FxiOS") ? An : m(e2.toLowerCase(), Jn.toLowerCase()) ? Jn : rs(e2, t2) ? m(e2, hn) ? Bn : bn : m(e2, Mn) ? Mn : m(e2, "MSIE") || m(e2, "Trident/") ? Pn : m(e2, "Gecko") ? Mn : "";
  }, ss = { [Fn]: [new RegExp("rv:" + Yn)], [On]: [new RegExp($n + "?\\/" + Yn)], [xn]: [new RegExp("(" + xn + "|CrMo)\\/" + Yn)], [Cn]: [new RegExp("CriOS\\/" + Yn)], "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/" + Yn)], [bn]: [Kn], [Bn]: [Kn], [Tn]: [new RegExp("(Opera|OPR)\\/" + Yn)], [Mn]: [new RegExp(Mn + "\\/" + Yn)], [An]: [new RegExp("FxiOS\\/" + Yn)], [Jn]: [new RegExp("Konqueror[:/]?" + Yn, "i")], [wn]: [new RegExp(wn + " " + Yn), Kn], [Nn]: [new RegExp("android\\s" + Yn, "i")], [En]: [new RegExp(kn + "\\/" + Yn)], [Pn]: [new RegExp("(rv:|MSIE )" + Yn)], Mozilla: [new RegExp("rv:" + Yn)] }, os = [[new RegExp(qn + "; " + qn + " (.*?)[);]", "i"), (e2) => [qn, e2 && e2[1] || ""]], [new RegExp(Ln, "i"), [Ln, ""]], [new RegExp(Dn, "i"), [Dn, ""]], [es, [wn, ""]], [new RegExp(Hn, "i"), (e2, t2) => {
    if (/Phone/.test(t2) || /WPDesktop/.test(t2)) return [jn, ""];
    if (new RegExp(hn).test(t2) && !/IEMobile\b/.test(t2)) return [Hn + " " + hn, ""];
    var i2 = /Windows NT ([0-9.]+)/i.exec(t2);
    if (i2 && i2[1]) {
      var r2 = i2[1], n2 = ts[r2] || "";
      return /arm/i.test(t2) && (n2 = "RT"), [Hn, n2];
    }
    return [Hn, ""];
  }], [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, (e2) => {
    if (e2 && e2[3]) {
      var t2 = [e2[3], e2[4], e2[5] || "0"];
      return [pn, t2.join(".")];
    }
    return [pn, ""];
  }], [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, (e2) => {
    var t2 = "";
    return e2 && e2.length >= 3 && (t2 = F(e2[2]) ? e2[3] : e2[2]), ["watchOS", t2];
  }], [new RegExp("(" + _n + " (\\d+)\\.(\\d+)\\.?(\\d+)?|" + _n + ")", "i"), (e2) => {
    if (e2 && e2[2]) {
      var t2 = [e2[2], e2[3], e2[4] || "0"];
      return [_n, t2.join(".")];
    }
    return [_n, ""];
  }], [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, (e2) => {
    var t2 = ["Mac OS X", ""];
    if (e2 && e2[1]) {
      var i2 = [e2[1], e2[2], e2[3] || "0"];
      t2[1] = i2.join(".");
    }
    return t2;
  }], [/Mac/i, ["Mac OS X", ""]], [/CrOS/, [In, ""]], [/Linux|debian/i, ["Linux", ""]]], as = function(e2) {
    return Zn.test(e2) ? Ln : Qn.test(e2) ? Dn : Xn.test(e2) ? qn : new RegExp(zn, "i").test(e2) ? zn : new RegExp("(" + jn + "|WPDesktop)", "i").test(e2) ? jn : /iPad/.test(e2) ? fn : /iPod/.test(e2) ? "iPod Touch" : /iPhone/.test(e2) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(e2) ? yn : es.test(e2) ? wn : /(kobo)\s(ereader|touch)/i.test(e2) ? "Kobo" : new RegExp(Un, "i").test(e2) ? Un : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(e2) || /(kf[a-z]+)( bui|\)).+silk\//i.test(e2) ? "Kindle Fire" : /(Android|ZTE)/i.test(e2) ? !new RegExp(hn).test(e2) || /(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(e2) ? /pixel[\daxl ]{1,6}/i.test(e2) && !/pixel c/i.test(e2) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(e2) || /lmy47v/i.test(e2) && !/QTAQZ3/i.test(e2) ? _n : gn : _n : new RegExp("(pda|" + hn + ")", "i").test(e2) ? Vn : new RegExp(vn, "i").test(e2) && !new RegExp(vn + " pc", "i").test(e2) ? Gn : "";
  }, ls = "https?://(.*)", us = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "irclid", "_kx"], cs = X(["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid"], us), ds = "<masked>", hs = { campaignParams: function() {
    var { customTrackedParams: e2, maskPersonalDataProperties: t2, customPersonalDataProperties: i2 } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
    if (!a$1) return {};
    var r2 = t2 ? X([], us, i2 || []) : [];
    return this._campaignParamsFromUrl(xt(a$1.URL, r2, ds), e2);
  }, _campaignParamsFromUrl: function(e2, t2) {
    var i2 = cs.concat(t2 || []), r2 = {};
    return Y(i2, function(t3) {
      var i3 = Et(e2, t3);
      r2[t3] = i3 || null;
    }), r2;
  }, _searchEngine: function(e2) {
    return e2 ? 0 === e2.search(ls + "google.([^/?]*)") ? "google" : 0 === e2.search(ls + "bing.com") ? "bing" : 0 === e2.search(ls + "yahoo.com") ? "yahoo" : 0 === e2.search(ls + "duckduckgo.com") ? "duckduckgo" : null : null;
  }, _searchInfoFromReferrer: function(e2) {
    var t2 = hs._searchEngine(e2), i2 = "yahoo" != t2 ? "q" : "p", r2 = {};
    if (!$(t2)) {
      r2.$search_engine = t2;
      var n2 = a$1 ? Et(a$1.referrer, i2) : "";
      n2.length && (r2.ph_keyword = n2);
    }
    return r2;
  }, searchInfo: function() {
    var e2 = null == a$1 ? void 0 : a$1.referrer;
    return e2 ? this._searchInfoFromReferrer(e2) : {};
  }, browser: ns, browserVersion: function(e2, t2) {
    var i2 = ns(e2, t2), r2 = ss[i2];
    if (F(r2)) return null;
    for (var n2 = 0; n2 < r2.length; n2++) {
      var s2 = r2[n2], o2 = e2.match(s2);
      if (o2) return parseFloat(o2[o2.length - 2]);
    }
    return null;
  }, browserLanguage: function() {
    return navigator.language || navigator.userLanguage;
  }, browserLanguagePrefix: function() {
    var e2 = this.browserLanguage();
    return "string" == typeof e2 ? e2.split("-")[0] : void 0;
  }, os: function(e2) {
    for (var t2 = 0; t2 < os.length; t2++) {
      var [i2, r2] = os[t2], n2 = i2.exec(e2), s2 = n2 && (I(r2) ? r2(n2, e2) : r2);
      if (s2) return s2;
    }
    return ["", ""];
  }, device: as, deviceType: function(e2) {
    var t2 = as(e2);
    return t2 === fn || t2 === gn || "Kobo" === t2 || "Kindle Fire" === t2 || t2 === Gn ? vn : t2 === Ln || t2 === qn || t2 === Dn || t2 === zn ? "Console" : t2 === yn ? "Wearable" : t2 ? hn : "Desktop";
  }, referrer: function() {
    return (null == a$1 ? void 0 : a$1.referrer) || "$direct";
  }, referringDomain: function() {
    var e2;
    return null != a$1 && a$1.referrer && (null === (e2 = St(a$1.referrer)) || void 0 === e2 ? void 0 : e2.host) || "$direct";
  }, referrerInfo: function() {
    return { $referrer: this.referrer(), $referring_domain: this.referringDomain() };
  }, personInfo: function() {
    var { maskPersonalDataProperties: e2, customPersonalDataProperties: t2 } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, i2 = e2 ? X([], us, t2 || []) : [], r2 = null == l ? void 0 : l.href.substring(0, 1e3);
    return { r: this.referrer().substring(0, 1e3), u: r2 ? xt(r2, i2, ds) : void 0 };
  }, personPropsFromInfo: function(e2) {
    var t2, { r: i2, u: r2 } = e2, n2 = { $referrer: i2, $referring_domain: null == i2 ? void 0 : "$direct" == i2 ? "$direct" : null === (t2 = St(i2)) || void 0 === t2 ? void 0 : t2.host };
    if (r2) {
      n2.$current_url = r2;
      var s2 = St(r2);
      n2.$host = null == s2 ? void 0 : s2.host, n2.$pathname = null == s2 ? void 0 : s2.pathname;
      var o2 = this._campaignParamsFromUrl(r2);
      K(n2, o2);
    }
    if (i2) {
      var a2 = this._searchInfoFromReferrer(i2);
      K(n2, a2);
    }
    return n2;
  }, initialPersonPropsFromInfo: function(e2) {
    var t2 = this.personPropsFromInfo(e2), i2 = {};
    return Y(t2, function(e3, t3) {
      i2["$initial_".concat(b(t3))] = e3;
    }), i2;
  }, timezone: function() {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone;
    } catch (e2) {
      return;
    }
  }, timezoneOffset: function() {
    try {
      return (/* @__PURE__ */ new Date()).getTimezoneOffset();
    } catch (e2) {
      return;
    }
  }, properties: function() {
    var { maskPersonalDataProperties: e2, customPersonalDataProperties: i2 } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
    if (!h) return {};
    var r2 = e2 ? X([], us, i2 || []) : [], [n2, s2] = hs.os(h);
    return K(te({ $os: n2, $os_version: s2, $browser: hs.browser(h, navigator.vendor), $device: hs.device(h), $device_type: hs.deviceType(h), $timezone: hs.timezone(), $timezone_offset: hs.timezoneOffset() }), { $current_url: xt(null == l ? void 0 : l.href, r2, ds), $host: null == l ? void 0 : l.host, $pathname: null == l ? void 0 : l.pathname, $raw_user_agent: h.length > 1e3 ? h.substring(0, 997) + "..." : h, $browser_version: hs.browserVersion(h, navigator.vendor), $browser_language: hs.browserLanguage(), $browser_language_prefix: hs.browserLanguagePrefix(), $screen_height: null == t$1 ? void 0 : t$1.screen.height, $screen_width: null == t$1 ? void 0 : t$1.screen.width, $viewport_height: null == t$1 ? void 0 : t$1.innerHeight, $viewport_width: null == t$1 ? void 0 : t$1.innerWidth, $lib: "web", $lib_version: _.LIB_VERSION, $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10), $time: Date.now() / 1e3 });
  }, people_properties: function() {
    if (!h) return {};
    var [e2, t2] = hs.os(h);
    return K(te({ $os: e2, $os_version: t2, $browser: hs.browser(h, navigator.vendor) }), { $browser_version: hs.browserVersion(h, navigator.vendor) });
  } }, ps = B("[FeatureFlags]"), _s = "$active_feature_flags", vs = "$override_feature_flags", gs = "$feature_flag_payloads", fs = "$override_feature_flag_payloads", ms = "$feature_flag_request_id", ys = (e2) => {
    var t2 = {};
    for (var [i2, r2] of Q(e2 || {})) r2 && (t2[i2] = r2);
    return t2;
  }, bs = (e2) => {
    var t2 = e2.flags;
    return t2 ? (e2.featureFlags = Object.fromEntries(Object.keys(t2).map((e3) => {
      var i2;
      return [e3, null !== (i2 = t2[e3].variant) && void 0 !== i2 ? i2 : t2[e3].enabled];
    })), e2.featureFlagPayloads = Object.fromEntries(Object.keys(t2).filter((e3) => t2[e3].enabled).filter((e3) => {
      var i2;
      return null === (i2 = t2[e3].metadata) || void 0 === i2 ? void 0 : i2.payload;
    }).map((e3) => {
      var i2;
      return [e3, null === (i2 = t2[e3].metadata) || void 0 === i2 ? void 0 : i2.payload];
    }))) : ps.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), e2;
  };
  !function(e2) {
    e2.FeatureFlags = "feature_flags", e2.Recordings = "recordings";
  }(is || (is = {}));
  class ws {
    constructor(e2) {
      W(this, "_override_warning", false), W(this, "_hasLoadedFlags", false), W(this, "_requestInFlight", false), W(this, "_reloadingDisabled", false), W(this, "_additionalReloadRequested", false), W(this, "_decideCalled", false), W(this, "_flagsLoadedFromRemote", false), this.instance = e2, this.featureFlagEventHandlers = [];
    }
    decide() {
      if (this.instance.config.__preview_remote_config) this._decideCalled = true;
      else {
        var e2 = !this._reloadDebouncer && (this.instance.config.advanced_disable_feature_flags || this.instance.config.advanced_disable_feature_flags_on_first_load);
        this._callDecideEndpoint({ disableFlags: e2 });
      }
    }
    get hasLoadedFlags() {
      return this._hasLoadedFlags;
    }
    getFlags() {
      return Object.keys(this.getFlagVariants());
    }
    getFlagsWithDetails() {
      var e2 = this.instance.get_property(Te), t2 = this.instance.get_property(vs), i2 = this.instance.get_property(fs);
      if (!i2 && !t2) return e2 || {};
      var r2 = K({}, e2 || {}), n2 = [.../* @__PURE__ */ new Set([...Object.keys(i2 || {}), ...Object.keys(t2 || {})])];
      for (var s2 of n2) {
        var o2, a2, l2 = r2[s2], u2 = null == t2 ? void 0 : t2[s2], c2 = F(u2) ? null !== (o2 = null == l2 ? void 0 : l2.enabled) && void 0 !== o2 && o2 : !!u2, d2 = F(u2) ? l2.variant : "string" == typeof u2 ? u2 : void 0, h2 = null == i2 ? void 0 : i2[s2], p2 = z(z({}, l2), {}, { enabled: c2, variant: c2 ? null != d2 ? d2 : null == l2 ? void 0 : l2.variant : void 0 });
        if (c2 !== (null == l2 ? void 0 : l2.enabled) && (p2.original_enabled = null == l2 ? void 0 : l2.enabled), d2 !== (null == l2 ? void 0 : l2.variant) && (p2.original_variant = null == l2 ? void 0 : l2.variant), h2) p2.metadata = z(z({}, null == l2 ? void 0 : l2.metadata), {}, { payload: h2, original_payload: null == l2 || null === (a2 = l2.metadata) || void 0 === a2 ? void 0 : a2.payload });
        r2[s2] = p2;
      }
      return this._override_warning || (ps.warn(" Overriding feature flag details!", { flagDetails: e2, overriddenPayloads: i2, finalDetails: r2 }), this._override_warning = true), r2;
    }
    getFlagVariants() {
      var e2 = this.instance.get_property(Pe), t2 = this.instance.get_property(vs);
      if (!t2) return e2 || {};
      for (var i2 = K({}, e2), r2 = Object.keys(t2), n2 = 0; n2 < r2.length; n2++) i2[r2[n2]] = t2[r2[n2]];
      return this._override_warning || (ps.warn(" Overriding feature flags!", { enabledFlags: e2, overriddenFlags: t2, finalFlags: i2 }), this._override_warning = true), i2;
    }
    getFlagPayloads() {
      var e2 = this.instance.get_property(gs), t2 = this.instance.get_property(fs);
      if (!t2) return e2 || {};
      for (var i2 = K({}, e2 || {}), r2 = Object.keys(t2), n2 = 0; n2 < r2.length; n2++) i2[r2[n2]] = t2[r2[n2]];
      return this._override_warning || (ps.warn(" Overriding feature flag payloads!", { flagPayloads: e2, overriddenPayloads: t2, finalPayloads: i2 }), this._override_warning = true), i2;
    }
    reloadFeatureFlags() {
      this._reloadingDisabled || this.instance.config.advanced_disable_feature_flags || this._reloadDebouncer || (this._reloadDebouncer = setTimeout(() => {
        this._callDecideEndpoint();
      }, 5));
    }
    clearDebouncer() {
      clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0;
    }
    ensureFlagsLoaded() {
      this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags();
    }
    setAnonymousDistinctId(e2) {
      this.$anon_distinct_id = e2;
    }
    setReloadingPaused(e2) {
      this._reloadingDisabled = e2;
    }
    _callDecideEndpoint(t2) {
      var i2;
      if (this.clearDebouncer(), !this.instance.config.advanced_disable_decide) if (this._requestInFlight) this._additionalReloadRequested = true;
      else {
        var r2 = { token: this.instance.config.token, distinct_id: this.instance.get_distinct_id(), groups: this.instance.getGroups(), $anon_distinct_id: this.$anon_distinct_id, person_properties: z(z({}, (null === (i2 = this.instance.persistence) || void 0 === i2 ? void 0 : i2.get_initial_props()) || {}), this.instance.get_property(Re) || {}), group_properties: this.instance.get_property($e) };
        (null != t2 && t2.disableFlags || this.instance.config.advanced_disable_feature_flags) && (r2.disable_flags = true);
        var n2 = this.instance.config.__preview_flags_v2 && this.instance.config.__preview_remote_config;
        n2 && (r2.timezone = hs.timezone()), this._requestInFlight = true, this.instance._send_request({ method: "POST", url: this.instance.requestRouter.endpointFor("api", n2 ? "/flags/?v=2" : "/decide/?v=4"), data: r2, compression: this.instance.config.disable_compression ? void 0 : e$1.Base64, timeout: this.instance.config.feature_flag_request_timeout_ms, callback: (e2) => {
          var t3, i3, n3, s2 = true;
          (200 === e2.statusCode && (this._additionalReloadRequested || (this.$anon_distinct_id = void 0), s2 = false), this._requestInFlight = false, this._decideCalled) || (this._decideCalled = true, this.instance._onRemoteConfig(null !== (n3 = e2.json) && void 0 !== n3 ? n3 : {}));
          r2.disable_flags && !this._additionalReloadRequested || (this._flagsLoadedFromRemote = !s2, e2.json && null !== (t3 = e2.json.quotaLimited) && void 0 !== t3 && t3.includes(is.FeatureFlags) ? ps.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : (this.receivedFeatureFlags(null !== (i3 = e2.json) && void 0 !== i3 ? i3 : {}, s2), this._additionalReloadRequested && (this._additionalReloadRequested = false, this._callDecideEndpoint())));
        } });
      }
    }
    getFeatureFlag(e2) {
      var t2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      if (this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0) {
        var i2 = this.getFlagVariants()[e2], r2 = "".concat(i2), n2 = this.instance.get_property(ms) || void 0, s2 = this.instance.get_property(Ae) || {};
        if ((t2.send_event || !("send_event" in t2)) && (!(e2 in s2) || !s2[e2].includes(r2))) {
          var o2, a2, l2, u2, c2, d2, h2, p2, _2, v2, g3;
          x(s2[e2]) ? s2[e2].push(r2) : s2[e2] = [r2], null === (o2 = this.instance.persistence) || void 0 === o2 || o2.register({ [Ae]: s2 });
          var f2 = this.getFeatureFlagDetails(e2), m2 = { $feature_flag: e2, $feature_flag_response: i2, $feature_flag_payload: this.getFeatureFlagPayload(e2) || null, $feature_flag_request_id: n2, $feature_flag_bootstrapped_response: (null === (a2 = this.instance.config.bootstrap) || void 0 === a2 || null === (l2 = a2.featureFlags) || void 0 === l2 ? void 0 : l2[e2]) || null, $feature_flag_bootstrapped_payload: (null === (u2 = this.instance.config.bootstrap) || void 0 === u2 || null === (c2 = u2.featureFlagPayloads) || void 0 === c2 ? void 0 : c2[e2]) || null, $used_bootstrap_value: !this._flagsLoadedFromRemote };
          F(null == f2 || null === (d2 = f2.metadata) || void 0 === d2 ? void 0 : d2.version) || (m2.$feature_flag_version = f2.metadata.version);
          var y2, b2 = null !== (h2 = null == f2 || null === (p2 = f2.reason) || void 0 === p2 ? void 0 : p2.description) && void 0 !== h2 ? h2 : null == f2 || null === (_2 = f2.reason) || void 0 === _2 ? void 0 : _2.code;
          if (b2 && (m2.$feature_flag_reason = b2), null != f2 && null !== (v2 = f2.metadata) && void 0 !== v2 && v2.id && (m2.$feature_flag_id = f2.metadata.id), F(null == f2 ? void 0 : f2.original_variant) && F(null == f2 ? void 0 : f2.original_enabled) || (m2.$feature_flag_original_response = F(f2.original_variant) ? f2.original_enabled : f2.original_variant), null != f2 && null !== (g3 = f2.metadata) && void 0 !== g3 && g3.original_payload) m2.$feature_flag_original_payload = null == f2 || null === (y2 = f2.metadata) || void 0 === y2 ? void 0 : y2.original_payload;
          this.instance.capture("$feature_flag_called", m2);
        }
        return i2;
      }
      ps.warn('getFeatureFlag for key "' + e2 + `" failed. Feature flags didn't load in time.`);
    }
    getFeatureFlagDetails(e2) {
      return this.getFlagsWithDetails()[e2];
    }
    getFeatureFlagPayload(e2) {
      return this.getFlagPayloads()[e2];
    }
    getRemoteConfigPayload(t2, i2) {
      var r2 = this.instance.config.token;
      this.instance._send_request({ method: "POST", url: this.instance.requestRouter.endpointFor("api", "/decide/?v=4"), data: { distinct_id: this.instance.get_distinct_id(), token: r2 }, compression: this.instance.config.disable_compression ? void 0 : e$1.Base64, timeout: this.instance.config.feature_flag_request_timeout_ms, callback: (e2) => {
        var r3, n2 = null === (r3 = e2.json) || void 0 === r3 ? void 0 : r3.featureFlagPayloads;
        i2((null == n2 ? void 0 : n2[t2]) || void 0);
      } });
    }
    isFeatureEnabled(e2) {
      var t2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      if (this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0) return !!this.getFeatureFlag(e2, t2);
      ps.warn('isFeatureEnabled for key "' + e2 + `" failed. Feature flags didn't load in time.`);
    }
    addFeatureFlagsHandler(e2) {
      this.featureFlagEventHandlers.push(e2);
    }
    removeFeatureFlagsHandler(e2) {
      this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((t2) => t2 !== e2);
    }
    receivedFeatureFlags(e2, t2) {
      if (this.instance.persistence) {
        this._hasLoadedFlags = true;
        var i2 = this.getFlagVariants(), r2 = this.getFlagPayloads(), n2 = this.getFlagsWithDetails();
        !function(e3, t3) {
          var i3 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, r3 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, n3 = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, s2 = bs(e3), o2 = s2.flags, a2 = s2.featureFlags, l2 = s2.featureFlagPayloads;
          if (a2) {
            var u2 = e3.requestId;
            if (x(a2)) {
              ps.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
              var c2 = {};
              if (a2) for (var d2 = 0; d2 < a2.length; d2++) c2[a2[d2]] = true;
              t3 && t3.register({ [_s]: a2, [Pe]: c2 });
            } else {
              var h2 = a2, p2 = l2, _2 = o2;
              e3.errorsWhileComputingFlags && (h2 = z(z({}, i3), h2), p2 = z(z({}, r3), p2), _2 = z(z({}, n3), _2)), t3 && t3.register(z({ [_s]: Object.keys(ys(h2)), [Pe]: h2 || {}, [gs]: p2 || {}, [Te]: _2 || {} }, u2 ? { [ms]: u2 } : {}));
            }
          }
        }(e2, this.instance.persistence, i2, r2, n2), this._fireFeatureFlagsCallbacks(t2);
      }
    }
    override(e2) {
      var t2 = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      ps.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({ flags: e2, suppressWarning: t2 });
    }
    overrideFeatureFlags(e2) {
      if (!this.instance.__loaded || !this.instance.persistence) return ps.uninitializedWarning("posthog.featureFlags.overrideFeatureFlags");
      if (false === e2) return this.instance.persistence.unregister(vs), this.instance.persistence.unregister(fs), void this._fireFeatureFlagsCallbacks();
      if (e2 && "object" == typeof e2 && ("flags" in e2 || "payloads" in e2)) {
        var t2, i2 = e2;
        if (this._override_warning = Boolean(null !== (t2 = i2.suppressWarning) && void 0 !== t2 && t2), "flags" in i2) {
          if (false === i2.flags) this.instance.persistence.unregister(vs);
          else if (i2.flags) if (x(i2.flags)) {
            for (var r2 = {}, n2 = 0; n2 < i2.flags.length; n2++) r2[i2.flags[n2]] = true;
            this.instance.persistence.register({ [vs]: r2 });
          } else this.instance.persistence.register({ [vs]: i2.flags });
        }
        return "payloads" in i2 && (false === i2.payloads ? this.instance.persistence.unregister(fs) : i2.payloads && this.instance.persistence.register({ [fs]: i2.payloads })), void this._fireFeatureFlagsCallbacks();
      }
      this._fireFeatureFlagsCallbacks();
    }
    onFeatureFlags(e2) {
      if (this.addFeatureFlagsHandler(e2), this._hasLoadedFlags) {
        var { flags: t2, flagVariants: i2 } = this._prepareFeatureFlagsForCallbacks();
        e2(t2, i2);
      }
      return () => this.removeFeatureFlagsHandler(e2);
    }
    updateEarlyAccessFeatureEnrollment(e2, t2) {
      var i2, r2 = (this.instance.get_property(Fe) || []).find((t3) => t3.flagKey === e2), n2 = { ["$feature_enrollment/".concat(e2)]: t2 }, s2 = { $feature_flag: e2, $feature_enrollment: t2, $set: n2 };
      r2 && (s2.$early_access_feature_name = r2.name), this.instance.capture("$feature_enrollment_update", s2), this.setPersonPropertiesForFlags(n2, false);
      var o2 = z(z({}, this.getFlagVariants()), {}, { [e2]: t2 });
      null === (i2 = this.instance.persistence) || void 0 === i2 || i2.register({ [_s]: Object.keys(ys(o2)), [Pe]: o2 }), this._fireFeatureFlagsCallbacks();
    }
    getEarlyAccessFeatures(e2) {
      var t2 = arguments.length > 1 && void 0 !== arguments[1] && arguments[1], i2 = arguments.length > 2 ? arguments[2] : void 0, r2 = this.instance.get_property(Fe), n2 = i2 ? "&".concat(i2.map((e3) => "stage=".concat(e3)).join("&")) : "";
      if (r2 && !t2) return e2(r2);
      this.instance._send_request({ url: this.instance.requestRouter.endpointFor("api", "/api/early_access_features/?token=".concat(this.instance.config.token).concat(n2)), method: "GET", callback: (t3) => {
        var i3;
        if (t3.json) {
          var r3 = t3.json.earlyAccessFeatures;
          return null === (i3 = this.instance.persistence) || void 0 === i3 || i3.register({ [Fe]: r3 }), e2(r3);
        }
      } });
    }
    _prepareFeatureFlagsForCallbacks() {
      var e2 = this.getFlags(), t2 = this.getFlagVariants();
      return { flags: e2.filter((e3) => t2[e3]), flagVariants: Object.keys(t2).filter((e3) => t2[e3]).reduce((e3, i2) => (e3[i2] = t2[i2], e3), {}) };
    }
    _fireFeatureFlagsCallbacks(e2) {
      var { flags: t2, flagVariants: i2 } = this._prepareFeatureFlagsForCallbacks();
      this.featureFlagEventHandlers.forEach((r2) => r2(t2, i2, { errorsLoading: e2 }));
    }
    setPersonPropertiesForFlags(e2) {
      var t2 = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1], i2 = this.instance.get_property(Re) || {};
      this.instance.register({ [Re]: z(z({}, i2), e2) }), t2 && this.instance.reloadFeatureFlags();
    }
    resetPersonPropertiesForFlags() {
      this.instance.unregister(Re);
    }
    setGroupPropertiesForFlags(e2) {
      var t2 = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1], i2 = this.instance.get_property($e) || {};
      0 !== Object.keys(i2).length && Object.keys(i2).forEach((t3) => {
        i2[t3] = z(z({}, i2[t3]), e2[t3]), delete e2[t3];
      }), this.instance.register({ [$e]: z(z({}, i2), e2) }), t2 && this.instance.reloadFeatureFlags();
    }
    resetGroupPropertiesForFlags(e2) {
      if (e2) {
        var t2 = this.instance.get_property($e) || {};
        this.instance.register({ [$e]: z(z({}, t2), {}, { [e2]: {} }) });
      } else this.instance.unregister($e);
    }
  }
  var Ss = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"];
  class ks {
    constructor(e2) {
      this.config = e2, this.props = {}, this.campaign_params_saved = false, this.name = ((e3) => {
        var t2 = "";
        return e3.token && (t2 = e3.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), e3.persistence_name ? "ph_" + e3.persistence_name : "ph_" + t2 + "_posthog";
      })(e2), this.storage = this.buildStorage(e2), this.load(), e2.debug && N.info("Persistence loaded", e2.persistence, z({}, this.props)), this.update_config(e2, e2), this.save();
    }
    buildStorage(e2) {
      -1 === Ss.indexOf(e2.persistence.toLowerCase()) && (N.critical("Unknown persistence type " + e2.persistence + "; falling back to localStorage+cookie"), e2.persistence = "localStorage+cookie");
      var t2 = e2.persistence.toLowerCase();
      return "localstorage" === t2 && Jt.is_supported() ? Jt : "localstorage+cookie" === t2 && Kt.is_supported() ? Kt : "sessionstorage" === t2 && ei.is_supported() ? ei : "memory" === t2 ? Qt : "cookie" === t2 ? Vt : Kt.is_supported() ? Kt : Vt;
    }
    properties() {
      var e2 = {};
      return Y(this.props, function(t2, i2) {
        if (i2 === Pe && C(t2)) for (var r2 = Object.keys(t2), n2 = 0; n2 < r2.length; n2++) e2["$feature/".concat(r2[n2])] = t2[r2[n2]];
        else a2 = i2, l2 = false, ($(o2 = We) ? l2 : s$1 && o2.indexOf === s$1 ? -1 != o2.indexOf(a2) : (Y(o2, function(e3) {
          if (l2 || (l2 = e3 === a2)) return G;
        }), l2)) || (e2[i2] = t2);
        var o2, a2, l2;
      }), e2;
    }
    load() {
      if (!this.disabled) {
        var e2 = this.storage.parse(this.name);
        e2 && (this.props = K({}, e2));
      }
    }
    save() {
      this.disabled || this.storage.set(this.name, this.props, this.expire_days, this.cross_subdomain, this.secure, this.config.debug);
    }
    remove() {
      this.storage.remove(this.name, false), this.storage.remove(this.name, true);
    }
    clear() {
      this.remove(), this.props = {};
    }
    register_once(e2, t2, i2) {
      if (C(e2)) {
        F(t2) && (t2 = "None"), this.expire_days = F(i2) ? this.default_expiry : i2;
        var r2 = false;
        if (Y(e2, (e3, i3) => {
          this.props.hasOwnProperty(i3) && this.props[i3] !== t2 || (this.props[i3] = e3, r2 = true);
        }), r2) return this.save(), true;
      }
      return false;
    }
    register(e2, t2) {
      if (C(e2)) {
        this.expire_days = F(t2) ? this.default_expiry : t2;
        var i2 = false;
        if (Y(e2, (t3, r2) => {
          e2.hasOwnProperty(r2) && this.props[r2] !== t3 && (this.props[r2] = t3, i2 = true);
        }), i2) return this.save(), true;
      }
      return false;
    }
    unregister(e2) {
      e2 in this.props && (delete this.props[e2], this.save());
    }
    update_campaign_params() {
      if (!this.campaign_params_saved) {
        var e2 = hs.campaignParams({ customTrackedParams: this.config.custom_campaign_params, maskPersonalDataProperties: this.config.mask_personal_data_properties, customPersonalDataProperties: this.config.custom_personal_data_properties });
        P(te(e2)) || this.register(e2), this.campaign_params_saved = true;
      }
    }
    update_search_keyword() {
      this.register(hs.searchInfo());
    }
    update_referrer_info() {
      this.register_once(hs.referrerInfo(), void 0);
    }
    set_initial_person_info() {
      this.props[Ne] || this.props[Be] || this.register_once({ [He]: hs.personInfo({ maskPersonalDataProperties: this.config.mask_personal_data_properties, customPersonalDataProperties: this.config.custom_personal_data_properties }) }, void 0);
    }
    get_referrer_info() {
      return te({ $referrer: this.props.$referrer, $referring_domain: this.props.$referring_domain });
    }
    get_initial_props() {
      var e2 = {};
      Y([Be, Ne], (t3) => {
        var i3 = this.props[t3];
        i3 && Y(i3, function(t4, i4) {
          e2["$initial_" + b(i4)] = t4;
        });
      });
      var t2 = this.props[He];
      if (t2) {
        var i2 = hs.initialPersonPropsFromInfo(t2);
        K(e2, i2);
      }
      return e2;
    }
    safe_merge(e2) {
      return Y(this.props, function(t2, i2) {
        i2 in e2 || (e2[i2] = t2);
      }), e2;
    }
    update_config(e2, t2) {
      if (this.default_expiry = this.expire_days = e2.cookie_expiration, this.set_disabled(e2.disable_persistence), this.set_cross_subdomain(e2.cross_subdomain_cookie), this.set_secure(e2.secure_cookie), e2.persistence !== t2.persistence) {
        var i2 = this.buildStorage(e2), r2 = this.props;
        this.clear(), this.storage = i2, this.props = r2, this.save();
      }
    }
    set_disabled(e2) {
      this.disabled = e2, this.disabled ? this.remove() : this.save();
    }
    set_cross_subdomain(e2) {
      e2 !== this.cross_subdomain && (this.cross_subdomain = e2, this.remove(), this.save());
    }
    get_cross_subdomain() {
      return !!this.cross_subdomain;
    }
    set_secure(e2) {
      e2 !== this.secure && (this.secure = e2, this.remove(), this.save());
    }
    set_event_timer(e2, t2) {
      var i2 = this.props[ue] || {};
      i2[e2] = t2, this.props[ue] = i2, this.save();
    }
    remove_event_timer(e2) {
      var t2 = (this.props[ue] || {})[e2];
      return F(t2) || (delete this.props[ue][e2], this.save()), t2;
    }
    get_property(e2) {
      return this.props[e2];
    }
    set_property(e2, t2) {
      this.props[e2] = t2, this.save();
    }
  }
  var Es, xs, Is, Cs, Ps, Fs, Ts, Rs, $s, Os, Ms, As, Ls = {}, Ds = [], qs = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i, Ns = Array.isArray;
  function Bs(e2, t2) {
    for (var i2 in t2) e2[i2] = t2[i2];
    return e2;
  }
  function Hs(e2) {
    var t2 = e2.parentNode;
    t2 && t2.removeChild(e2);
  }
  function js(e2, t2, i2, r2, n2) {
    var s2 = { type: e2, props: t2, key: i2, ref: r2, __k: null, __: null, __b: 0, __e: null, __d: void 0, __c: null, constructor: void 0, __v: null == n2 ? ++Is : n2, __i: -1, __u: 0 };
    return null == n2 && null != xs.vnode && xs.vnode(s2), s2;
  }
  function Us(e2) {
    return e2.children;
  }
  function zs(e2, t2) {
    this.props = e2, this.context = t2;
  }
  function Ws(e2, t2) {
    if (null == t2) return e2.__ ? Ws(e2.__, e2.__i + 1) : null;
    for (var i2; t2 < e2.__k.length; t2++) if (null != (i2 = e2.__k[t2]) && null != i2.__e) return i2.__e;
    return "function" == typeof e2.type ? Ws(e2) : null;
  }
  function Vs(e2) {
    var t2, i2;
    if (null != (e2 = e2.__) && null != e2.__c) {
      for (e2.__e = e2.__c.base = null, t2 = 0; t2 < e2.__k.length; t2++) if (null != (i2 = e2.__k[t2]) && null != i2.__e) {
        e2.__e = e2.__c.base = i2.__e;
        break;
      }
      return Vs(e2);
    }
  }
  function Gs(e2) {
    (!e2.__d && (e2.__d = true) && Cs.push(e2) && !Js.__r++ || Ps !== xs.debounceRendering) && ((Ps = xs.debounceRendering) || Fs)(Js);
  }
  function Js() {
    var e2, t2, i2, r2, n2, s2, o2, a2, l2;
    for (Cs.sort(Ts); e2 = Cs.shift(); ) e2.__d && (t2 = Cs.length, r2 = void 0, s2 = (n2 = (i2 = e2).__v).__e, a2 = [], l2 = [], (o2 = i2.__P) && ((r2 = Bs({}, n2)).__v = n2.__v + 1, xs.vnode && xs.vnode(r2), ro(o2, r2, n2, i2.__n, void 0 !== o2.ownerSVGElement, 32 & n2.__u ? [s2] : null, a2, null == s2 ? Ws(n2) : s2, !!(32 & n2.__u), l2), r2.__.__k[r2.__i] = r2, no(a2, r2, l2), r2.__e != s2 && Vs(r2)), Cs.length > t2 && Cs.sort(Ts));
    Js.__r = 0;
  }
  function Ys(e2, t2, i2, r2, n2, s2, o2, a2, l2, u2, c2) {
    var d2, h2, p2, _2, v2, g3 = r2 && r2.__k || Ds, f2 = t2.length;
    for (i2.__d = l2, Ks(i2, t2, g3), l2 = i2.__d, d2 = 0; d2 < f2; d2++) null != (p2 = i2.__k[d2]) && "boolean" != typeof p2 && "function" != typeof p2 && (h2 = -1 === p2.__i ? Ls : g3[p2.__i] || Ls, p2.__i = d2, ro(e2, p2, h2, n2, s2, o2, a2, l2, u2, c2), _2 = p2.__e, p2.ref && h2.ref != p2.ref && (h2.ref && oo(h2.ref, null, p2), c2.push(p2.ref, p2.__c || _2, p2)), null == v2 && null != _2 && (v2 = _2), 65536 & p2.__u || h2.__k === p2.__k ? l2 = Xs(p2, l2, e2) : "function" == typeof p2.type && void 0 !== p2.__d ? l2 = p2.__d : _2 && (l2 = _2.nextSibling), p2.__d = void 0, p2.__u &= -196609);
    i2.__d = l2, i2.__e = v2;
  }
  function Ks(e2, t2, i2) {
    var r2, n2, s2, o2, a2, l2 = t2.length, u2 = i2.length, c2 = u2, d2 = 0;
    for (e2.__k = [], r2 = 0; r2 < l2; r2++) null != (n2 = e2.__k[r2] = null == (n2 = t2[r2]) || "boolean" == typeof n2 || "function" == typeof n2 ? null : "string" == typeof n2 || "number" == typeof n2 || "bigint" == typeof n2 || n2.constructor == String ? js(null, n2, null, null, n2) : Ns(n2) ? js(Us, { children: n2 }, null, null, null) : void 0 === n2.constructor && n2.__b > 0 ? js(n2.type, n2.props, n2.key, n2.ref ? n2.ref : null, n2.__v) : n2) ? (n2.__ = e2, n2.__b = e2.__b + 1, a2 = Qs(n2, i2, o2 = r2 + d2, c2), n2.__i = a2, s2 = null, -1 !== a2 && (c2--, (s2 = i2[a2]) && (s2.__u |= 131072)), null == s2 || null === s2.__v ? (-1 == a2 && d2--, "function" != typeof n2.type && (n2.__u |= 65536)) : a2 !== o2 && (a2 === o2 + 1 ? d2++ : a2 > o2 ? c2 > l2 - o2 ? d2 += a2 - o2 : d2-- : d2 = a2 < o2 && a2 == o2 - 1 ? a2 - o2 : 0, a2 !== r2 + d2 && (n2.__u |= 65536))) : (s2 = i2[r2]) && null == s2.key && s2.__e && (s2.__e == e2.__d && (e2.__d = Ws(s2)), ao(s2, s2, false), i2[r2] = null, c2--);
    if (c2) for (r2 = 0; r2 < u2; r2++) null != (s2 = i2[r2]) && 0 == (131072 & s2.__u) && (s2.__e == e2.__d && (e2.__d = Ws(s2)), ao(s2, s2));
  }
  function Xs(e2, t2, i2) {
    var r2, n2;
    if ("function" == typeof e2.type) {
      for (r2 = e2.__k, n2 = 0; r2 && n2 < r2.length; n2++) r2[n2] && (r2[n2].__ = e2, t2 = Xs(r2[n2], t2, i2));
      return t2;
    }
    return e2.__e != t2 && (i2.insertBefore(e2.__e, t2 || null), t2 = e2.__e), t2 && t2.nextSibling;
  }
  function Qs(e2, t2, i2, r2) {
    var n2 = e2.key, s2 = e2.type, o2 = i2 - 1, a2 = i2 + 1, l2 = t2[i2];
    if (null === l2 || l2 && n2 == l2.key && s2 === l2.type) return i2;
    if (r2 > (null != l2 && 0 == (131072 & l2.__u) ? 1 : 0)) for (; o2 >= 0 || a2 < t2.length; ) {
      if (o2 >= 0) {
        if ((l2 = t2[o2]) && 0 == (131072 & l2.__u) && n2 == l2.key && s2 === l2.type) return o2;
        o2--;
      }
      if (a2 < t2.length) {
        if ((l2 = t2[a2]) && 0 == (131072 & l2.__u) && n2 == l2.key && s2 === l2.type) return a2;
        a2++;
      }
    }
    return -1;
  }
  function Zs(e2, t2, i2) {
    "-" === t2[0] ? e2.setProperty(t2, null == i2 ? "" : i2) : e2[t2] = null == i2 ? "" : "number" != typeof i2 || qs.test(t2) ? i2 : i2 + "px";
  }
  function eo(e2, t2, i2, r2, n2) {
    var s2;
    e: if ("style" === t2) if ("string" == typeof i2) e2.style.cssText = i2;
    else {
      if ("string" == typeof r2 && (e2.style.cssText = r2 = ""), r2) for (t2 in r2) i2 && t2 in i2 || Zs(e2.style, t2, "");
      if (i2) for (t2 in i2) r2 && i2[t2] === r2[t2] || Zs(e2.style, t2, i2[t2]);
    }
    else if ("o" === t2[0] && "n" === t2[1]) s2 = t2 !== (t2 = t2.replace(/(PointerCapture)$|Capture$/, "$1")), t2 = t2.toLowerCase() in e2 ? t2.toLowerCase().slice(2) : t2.slice(2), e2.l || (e2.l = {}), e2.l[t2 + s2] = i2, i2 ? r2 ? i2.u = r2.u : (i2.u = Date.now(), e2.addEventListener(t2, s2 ? io : to, s2)) : e2.removeEventListener(t2, s2 ? io : to, s2);
    else {
      if (n2) t2 = t2.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
      else if ("width" !== t2 && "height" !== t2 && "href" !== t2 && "list" !== t2 && "form" !== t2 && "tabIndex" !== t2 && "download" !== t2 && "rowSpan" !== t2 && "colSpan" !== t2 && "role" !== t2 && t2 in e2) try {
        e2[t2] = null == i2 ? "" : i2;
        break e;
      } catch (e3) {
      }
      "function" == typeof i2 || (null == i2 || false === i2 && "-" !== t2[4] ? e2.removeAttribute(t2) : e2.setAttribute(t2, i2));
    }
  }
  function to(e2) {
    var t2 = this.l[e2.type + false];
    if (e2.t) {
      if (e2.t <= t2.u) return;
    } else e2.t = Date.now();
    return t2(xs.event ? xs.event(e2) : e2);
  }
  function io(e2) {
    return this.l[e2.type + true](xs.event ? xs.event(e2) : e2);
  }
  function ro(e2, t2, i2, r2, n2, s2, o2, a2, l2, u2) {
    var c2, d2, h2, p2, _2, v2, g3, f2, m2, y2, b2, w2, S2, k2, E2, x2 = t2.type;
    if (void 0 !== t2.constructor) return null;
    128 & i2.__u && (l2 = !!(32 & i2.__u), s2 = [a2 = t2.__e = i2.__e]), (c2 = xs.__b) && c2(t2);
    e: if ("function" == typeof x2) try {
      if (f2 = t2.props, m2 = (c2 = x2.contextType) && r2[c2.__c], y2 = c2 ? m2 ? m2.props.value : c2.__ : r2, i2.__c ? g3 = (d2 = t2.__c = i2.__c).__ = d2.__E : ("prototype" in x2 && x2.prototype.render ? t2.__c = d2 = new x2(f2, y2) : (t2.__c = d2 = new zs(f2, y2), d2.constructor = x2, d2.render = lo), m2 && m2.sub(d2), d2.props = f2, d2.state || (d2.state = {}), d2.context = y2, d2.__n = r2, h2 = d2.__d = true, d2.__h = [], d2._sb = []), null == d2.__s && (d2.__s = d2.state), null != x2.getDerivedStateFromProps && (d2.__s == d2.state && (d2.__s = Bs({}, d2.__s)), Bs(d2.__s, x2.getDerivedStateFromProps(f2, d2.__s))), p2 = d2.props, _2 = d2.state, d2.__v = t2, h2) null == x2.getDerivedStateFromProps && null != d2.componentWillMount && d2.componentWillMount(), null != d2.componentDidMount && d2.__h.push(d2.componentDidMount);
      else {
        if (null == x2.getDerivedStateFromProps && f2 !== p2 && null != d2.componentWillReceiveProps && d2.componentWillReceiveProps(f2, y2), !d2.__e && (null != d2.shouldComponentUpdate && false === d2.shouldComponentUpdate(f2, d2.__s, y2) || t2.__v === i2.__v)) {
          for (t2.__v !== i2.__v && (d2.props = f2, d2.state = d2.__s, d2.__d = false), t2.__e = i2.__e, t2.__k = i2.__k, t2.__k.forEach(function(e3) {
            e3 && (e3.__ = t2);
          }), b2 = 0; b2 < d2._sb.length; b2++) d2.__h.push(d2._sb[b2]);
          d2._sb = [], d2.__h.length && o2.push(d2);
          break e;
        }
        null != d2.componentWillUpdate && d2.componentWillUpdate(f2, d2.__s, y2), null != d2.componentDidUpdate && d2.__h.push(function() {
          d2.componentDidUpdate(p2, _2, v2);
        });
      }
      if (d2.context = y2, d2.props = f2, d2.__P = e2, d2.__e = false, w2 = xs.__r, S2 = 0, "prototype" in x2 && x2.prototype.render) {
        for (d2.state = d2.__s, d2.__d = false, w2 && w2(t2), c2 = d2.render(d2.props, d2.state, d2.context), k2 = 0; k2 < d2._sb.length; k2++) d2.__h.push(d2._sb[k2]);
        d2._sb = [];
      } else do {
        d2.__d = false, w2 && w2(t2), c2 = d2.render(d2.props, d2.state, d2.context), d2.state = d2.__s;
      } while (d2.__d && ++S2 < 25);
      d2.state = d2.__s, null != d2.getChildContext && (r2 = Bs(Bs({}, r2), d2.getChildContext())), h2 || null == d2.getSnapshotBeforeUpdate || (v2 = d2.getSnapshotBeforeUpdate(p2, _2)), Ys(e2, Ns(E2 = null != c2 && c2.type === Us && null == c2.key ? c2.props.children : c2) ? E2 : [E2], t2, i2, r2, n2, s2, o2, a2, l2, u2), d2.base = t2.__e, t2.__u &= -161, d2.__h.length && o2.push(d2), g3 && (d2.__E = d2.__ = null);
    } catch (e3) {
      t2.__v = null, l2 || null != s2 ? (t2.__e = a2, t2.__u |= l2 ? 160 : 32, s2[s2.indexOf(a2)] = null) : (t2.__e = i2.__e, t2.__k = i2.__k), xs.__e(e3, t2, i2);
    }
    else null == s2 && t2.__v === i2.__v ? (t2.__k = i2.__k, t2.__e = i2.__e) : t2.__e = so(i2.__e, t2, i2, r2, n2, s2, o2, l2, u2);
    (c2 = xs.diffed) && c2(t2);
  }
  function no(e2, t2, i2) {
    t2.__d = void 0;
    for (var r2 = 0; r2 < i2.length; r2++) oo(i2[r2], i2[++r2], i2[++r2]);
    xs.__c && xs.__c(t2, e2), e2.some(function(t3) {
      try {
        e2 = t3.__h, t3.__h = [], e2.some(function(e3) {
          e3.call(t3);
        });
      } catch (e3) {
        xs.__e(e3, t3.__v);
      }
    });
  }
  function so(e2, t2, i2, r2, n2, s2, o2, a2, l2) {
    var u2, c2, d2, h2, p2, _2, v2, g3 = i2.props, f2 = t2.props, m2 = t2.type;
    if ("svg" === m2 && (n2 = true), null != s2) {
      for (u2 = 0; u2 < s2.length; u2++) if ((p2 = s2[u2]) && "setAttribute" in p2 == !!m2 && (m2 ? p2.localName === m2 : 3 === p2.nodeType)) {
        e2 = p2, s2[u2] = null;
        break;
      }
    }
    if (null == e2) {
      if (null === m2) return document.createTextNode(f2);
      e2 = n2 ? document.createElementNS("http://www.w3.org/2000/svg", m2) : document.createElement(m2, f2.is && f2), s2 = null, a2 = false;
    }
    if (null === m2) g3 === f2 || a2 && e2.data === f2 || (e2.data = f2);
    else {
      if (s2 = s2 && Es.call(e2.childNodes), g3 = i2.props || Ls, !a2 && null != s2) for (g3 = {}, u2 = 0; u2 < e2.attributes.length; u2++) g3[(p2 = e2.attributes[u2]).name] = p2.value;
      for (u2 in g3) p2 = g3[u2], "children" == u2 || ("dangerouslySetInnerHTML" == u2 ? d2 = p2 : "key" === u2 || u2 in f2 || eo(e2, u2, null, p2, n2));
      for (u2 in f2) p2 = f2[u2], "children" == u2 ? h2 = p2 : "dangerouslySetInnerHTML" == u2 ? c2 = p2 : "value" == u2 ? _2 = p2 : "checked" == u2 ? v2 = p2 : "key" === u2 || a2 && "function" != typeof p2 || g3[u2] === p2 || eo(e2, u2, p2, g3[u2], n2);
      if (c2) a2 || d2 && (c2.__html === d2.__html || c2.__html === e2.innerHTML) || (e2.innerHTML = c2.__html), t2.__k = [];
      else if (d2 && (e2.innerHTML = ""), Ys(e2, Ns(h2) ? h2 : [h2], t2, i2, r2, n2 && "foreignObject" !== m2, s2, o2, s2 ? s2[0] : i2.__k && Ws(i2, 0), a2, l2), null != s2) for (u2 = s2.length; u2--; ) null != s2[u2] && Hs(s2[u2]);
      a2 || (u2 = "value", void 0 !== _2 && (_2 !== e2[u2] || "progress" === m2 && !_2 || "option" === m2 && _2 !== g3[u2]) && eo(e2, u2, _2, g3[u2], false), u2 = "checked", void 0 !== v2 && v2 !== e2[u2] && eo(e2, u2, v2, g3[u2], false));
    }
    return e2;
  }
  function oo(e2, t2, i2) {
    try {
      "function" == typeof e2 ? e2(t2) : e2.current = t2;
    } catch (e3) {
      xs.__e(e3, i2);
    }
  }
  function ao(e2, t2, i2) {
    var r2, n2;
    if (xs.unmount && xs.unmount(e2), (r2 = e2.ref) && (r2.current && r2.current !== e2.__e || oo(r2, null, t2)), null != (r2 = e2.__c)) {
      if (r2.componentWillUnmount) try {
        r2.componentWillUnmount();
      } catch (e3) {
        xs.__e(e3, t2);
      }
      r2.base = r2.__P = null, e2.__c = void 0;
    }
    if (r2 = e2.__k) for (n2 = 0; n2 < r2.length; n2++) r2[n2] && ao(r2[n2], t2, i2 || "function" != typeof e2.type);
    i2 || null == e2.__e || Hs(e2.__e), e2.__ = e2.__e = e2.__d = void 0;
  }
  function lo(e2, t2, i2) {
    return this.constructor(e2, i2);
  }
  Es = Ds.slice, xs = { __e: function(e2, t2, i2, r2) {
    for (var n2, s2, o2; t2 = t2.__; ) if ((n2 = t2.__c) && !n2.__) try {
      if ((s2 = n2.constructor) && null != s2.getDerivedStateFromError && (n2.setState(s2.getDerivedStateFromError(e2)), o2 = n2.__d), null != n2.componentDidCatch && (n2.componentDidCatch(e2, r2 || {}), o2 = n2.__d), o2) return n2.__E = n2;
    } catch (t3) {
      e2 = t3;
    }
    throw e2;
  } }, Is = 0, zs.prototype.setState = function(e2, t2) {
    var i2;
    i2 = null != this.__s && this.__s !== this.state ? this.__s : this.__s = Bs({}, this.state), "function" == typeof e2 && (e2 = e2(Bs({}, i2), this.props)), e2 && Bs(i2, e2), null != e2 && this.__v && (t2 && this._sb.push(t2), Gs(this));
  }, zs.prototype.forceUpdate = function(e2) {
    this.__v && (this.__e = true, e2 && this.__h.push(e2), Gs(this));
  }, zs.prototype.render = Us, Cs = [], Fs = "function" == typeof Promise ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, Ts = function(e2, t2) {
    return e2.__v.__b - t2.__v.__b;
  }, Js.__r = 0, Rs = 0, function(e2) {
    e2.Popover = "popover", e2.API = "api", e2.Widget = "widget";
  }($s || ($s = {})), function(e2) {
    e2.Open = "open", e2.MultipleChoice = "multiple_choice", e2.SingleChoice = "single_choice", e2.Rating = "rating", e2.Link = "link";
  }(Os || (Os = {})), function(e2) {
    e2.NextQuestion = "next_question", e2.End = "end", e2.ResponseBased = "response_based", e2.SpecificQuestion = "specific_question";
  }(Ms || (Ms = {})), function(e2) {
    e2.Once = "once", e2.Recurring = "recurring", e2.Always = "always";
  }(As || (As = {}));
  !function(e2, t2) {
    var i2 = { __c: t2 = "__cC" + Rs++, __: e2, Consumer: function(e3, t3) {
      return e3.children(t3);
    }, Provider: function(e3) {
      var i3, r2;
      return this.getChildContext || (i3 = [], (r2 = {})[t2] = this, this.getChildContext = function() {
        return r2;
      }, this.shouldComponentUpdate = function(e4) {
        this.props.value !== e4.value && i3.some(function(e5) {
          e5.__e = true, Gs(e5);
        });
      }, this.sub = function(e4) {
        i3.push(e4);
        var t3 = e4.componentWillUnmount;
        e4.componentWillUnmount = function() {
          i3.splice(i3.indexOf(e4), 1), t3 && t3.call(e4);
        };
      }), e3.children;
    } };
    i2.Provider.__ = i2.Consumer.contextType = i2;
  }({ isPreviewMode: false, previewPageIndex: 0, onPopupSurveyDismissed: () => {
  }, isPopup: true, onPreviewSubmit: () => {
  } });
  var uo = function(e2, t2) {
    if (!function(e3) {
      try {
        new RegExp(e3);
      } catch (e4) {
        return false;
      }
      return true;
    }(t2)) return false;
    try {
      return new RegExp(t2).test(e2);
    } catch (e3) {
      return false;
    }
  };
  class co {
    constructor() {
      W(this, "events", {}), this.events = {};
    }
    on(e2, t2) {
      return this.events[e2] || (this.events[e2] = []), this.events[e2].push(t2), () => {
        this.events[e2] = this.events[e2].filter((e3) => e3 !== t2);
      };
    }
    emit(e2, t2) {
      for (var i2 of this.events[e2] || []) i2(t2);
      for (var r2 of this.events["*"] || []) r2(e2, t2);
    }
  }
  class ho {
    constructor(e2) {
      W(this, "_debugEventEmitter", new co()), W(this, "checkStep", (e3, t2) => this.checkStepEvent(e3, t2) && this.checkStepUrl(e3, t2) && this.checkStepElement(e3, t2)), W(this, "checkStepEvent", (e3, t2) => null == t2 || !t2.event || (null == e3 ? void 0 : e3.event) === (null == t2 ? void 0 : t2.event)), this.instance = e2, this.actionEvents = /* @__PURE__ */ new Set(), this.actionRegistry = /* @__PURE__ */ new Set();
    }
    init() {
      var e2;
      if (!F(null === (e2 = this.instance) || void 0 === e2 ? void 0 : e2._addCaptureHook)) {
        var t2;
        null === (t2 = this.instance) || void 0 === t2 || t2._addCaptureHook((e3, t3) => {
          this.on(e3, t3);
        });
      }
    }
    register(e2) {
      var t2, i2;
      if (!F(null === (t2 = this.instance) || void 0 === t2 ? void 0 : t2._addCaptureHook) && (e2.forEach((e3) => {
        var t3, i3;
        null === (t3 = this.actionRegistry) || void 0 === t3 || t3.add(e3), null === (i3 = e3.steps) || void 0 === i3 || i3.forEach((e4) => {
          var t4;
          null === (t4 = this.actionEvents) || void 0 === t4 || t4.add((null == e4 ? void 0 : e4.event) || "");
        });
      }), null !== (i2 = this.instance) && void 0 !== i2 && i2.autocapture)) {
        var r2, n2 = /* @__PURE__ */ new Set();
        e2.forEach((e3) => {
          var t3;
          null === (t3 = e3.steps) || void 0 === t3 || t3.forEach((e4) => {
            null != e4 && e4.selector && n2.add(null == e4 ? void 0 : e4.selector);
          });
        }), null === (r2 = this.instance) || void 0 === r2 || r2.autocapture.setElementSelectors(n2);
      }
    }
    on(e2, t2) {
      var i2;
      null != t2 && 0 != e2.length && (this.actionEvents.has(e2) || this.actionEvents.has(null == t2 ? void 0 : t2.event)) && this.actionRegistry && (null === (i2 = this.actionRegistry) || void 0 === i2 ? void 0 : i2.size) > 0 && this.actionRegistry.forEach((e3) => {
        this.checkAction(t2, e3) && this._debugEventEmitter.emit("actionCaptured", e3.name);
      });
    }
    _addActionHook(e2) {
      this.onAction("actionCaptured", (t2) => e2(t2));
    }
    checkAction(e2, t2) {
      if (null == (null == t2 ? void 0 : t2.steps)) return false;
      for (var i2 of t2.steps) if (this.checkStep(e2, i2)) return true;
      return false;
    }
    onAction(e2, t2) {
      return this._debugEventEmitter.on(e2, t2);
    }
    checkStepUrl(e2, t2) {
      if (null != t2 && t2.url) {
        var i2, r2 = null == e2 || null === (i2 = e2.properties) || void 0 === i2 ? void 0 : i2.$current_url;
        if (!r2 || "string" != typeof r2) return false;
        if (!ho.matchString(r2, null == t2 ? void 0 : t2.url, (null == t2 ? void 0 : t2.url_matching) || "contains")) return false;
      }
      return true;
    }
    static matchString(e2, i2, r2) {
      switch (r2) {
        case "regex":
          return !!t$1 && uo(e2, i2);
        case "exact":
          return i2 === e2;
        case "contains":
          var n2 = ho.escapeStringRegexp(i2).replace(/_/g, ".").replace(/%/g, ".*");
          return uo(e2, n2);
        default:
          return false;
      }
    }
    static escapeStringRegexp(e2) {
      return e2.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d");
    }
    checkStepElement(e2, t2) {
      if ((null != t2 && t2.href || null != t2 && t2.tag_name || null != t2 && t2.text) && !this.getElementsList(e2).some((e3) => !(null != t2 && t2.href && !ho.matchString(e3.href || "", null == t2 ? void 0 : t2.href, (null == t2 ? void 0 : t2.href_matching) || "exact")) && ((null == t2 || !t2.tag_name || e3.tag_name === (null == t2 ? void 0 : t2.tag_name)) && !(null != t2 && t2.text && !ho.matchString(e3.text || "", null == t2 ? void 0 : t2.text, (null == t2 ? void 0 : t2.text_matching) || "exact") && !ho.matchString(e3.$el_text || "", null == t2 ? void 0 : t2.text, (null == t2 ? void 0 : t2.text_matching) || "exact"))))) return false;
      if (null != t2 && t2.selector) {
        var i2, r2 = null == e2 || null === (i2 = e2.properties) || void 0 === i2 ? void 0 : i2.$element_selectors;
        if (!r2) return false;
        if (!r2.includes(null == t2 ? void 0 : t2.selector)) return false;
      }
      return true;
    }
    getElementsList(e2) {
      return null == (null == e2 ? void 0 : e2.properties.$elements) ? [] : null == e2 ? void 0 : e2.properties.$elements;
    }
  }
  class po {
    constructor(e2) {
      this.instance = e2, this.eventToSurveys = /* @__PURE__ */ new Map(), this.actionToSurveys = /* @__PURE__ */ new Map();
    }
    register(e2) {
      var t2;
      F(null === (t2 = this.instance) || void 0 === t2 ? void 0 : t2._addCaptureHook) || (this.setupEventBasedSurveys(e2), this.setupActionBasedSurveys(e2));
    }
    setupActionBasedSurveys(e2) {
      var t2 = e2.filter((e3) => {
        var t3, i2, r2, n2;
        return (null === (t3 = e3.conditions) || void 0 === t3 ? void 0 : t3.actions) && (null === (i2 = e3.conditions) || void 0 === i2 || null === (r2 = i2.actions) || void 0 === r2 || null === (n2 = r2.values) || void 0 === n2 ? void 0 : n2.length) > 0;
      });
      if (0 !== t2.length) {
        if (null == this.actionMatcher) {
          this.actionMatcher = new ho(this.instance), this.actionMatcher.init();
          this.actionMatcher._addActionHook((e3) => {
            this.onAction(e3);
          });
        }
        t2.forEach((e3) => {
          var t3, i2, r2, n2, s2, o2, a2, l2, u2, c2;
          e3.conditions && null !== (t3 = e3.conditions) && void 0 !== t3 && t3.actions && null !== (i2 = e3.conditions) && void 0 !== i2 && null !== (r2 = i2.actions) && void 0 !== r2 && r2.values && (null === (n2 = e3.conditions) || void 0 === n2 || null === (s2 = n2.actions) || void 0 === s2 || null === (o2 = s2.values) || void 0 === o2 ? void 0 : o2.length) > 0 && (null === (a2 = this.actionMatcher) || void 0 === a2 || a2.register(e3.conditions.actions.values), null === (l2 = e3.conditions) || void 0 === l2 || null === (u2 = l2.actions) || void 0 === u2 || null === (c2 = u2.values) || void 0 === c2 || c2.forEach((t4) => {
            if (t4 && t4.name) {
              var i3 = this.actionToSurveys.get(t4.name);
              i3 && i3.push(e3.id), this.actionToSurveys.set(t4.name, i3 || [e3.id]);
            }
          }));
        });
      }
    }
    setupEventBasedSurveys(e2) {
      var t2;
      if (0 !== e2.filter((e3) => {
        var t3, i2, r2, n2;
        return (null === (t3 = e3.conditions) || void 0 === t3 ? void 0 : t3.events) && (null === (i2 = e3.conditions) || void 0 === i2 || null === (r2 = i2.events) || void 0 === r2 || null === (n2 = r2.values) || void 0 === n2 ? void 0 : n2.length) > 0;
      }).length) {
        null === (t2 = this.instance) || void 0 === t2 || t2._addCaptureHook((e3, t3) => {
          this.onEvent(e3, t3);
        }), e2.forEach((e3) => {
          var t3, i2, r2;
          null === (t3 = e3.conditions) || void 0 === t3 || null === (i2 = t3.events) || void 0 === i2 || null === (r2 = i2.values) || void 0 === r2 || r2.forEach((t4) => {
            if (t4 && t4.name) {
              var i3 = this.eventToSurveys.get(t4.name);
              i3 && i3.push(e3.id), this.eventToSurveys.set(t4.name, i3 || [e3.id]);
            }
          });
        });
      }
    }
    onEvent(e2, t2) {
      var i2, r2, n2 = (null === (i2 = this.instance) || void 0 === i2 || null === (r2 = i2.persistence) || void 0 === r2 ? void 0 : r2.props[Me]) || [];
      if (po.SURVEY_SHOWN_EVENT_NAME == e2 && t2 && n2.length > 0) {
        var s2, o2 = null == t2 || null === (s2 = t2.properties) || void 0 === s2 ? void 0 : s2.$survey_id;
        if (o2) {
          var a2 = n2.indexOf(o2);
          a2 >= 0 && (n2.splice(a2, 1), this._updateActivatedSurveys(n2));
        }
      } else this.eventToSurveys.has(e2) && this._updateActivatedSurveys(n2.concat(this.eventToSurveys.get(e2) || []));
    }
    onAction(e2) {
      var t2, i2, r2 = (null === (t2 = this.instance) || void 0 === t2 || null === (i2 = t2.persistence) || void 0 === i2 ? void 0 : i2.props[Me]) || [];
      this.actionToSurveys.has(e2) && this._updateActivatedSurveys(r2.concat(this.actionToSurveys.get(e2) || []));
    }
    _updateActivatedSurveys(e2) {
      var t2, i2;
      null === (t2 = this.instance) || void 0 === t2 || null === (i2 = t2.persistence) || void 0 === i2 || i2.register({ [Me]: [...new Set(e2)] });
    }
    getSurveys() {
      var e2, t2, i2 = null === (e2 = this.instance) || void 0 === e2 || null === (t2 = e2.persistence) || void 0 === t2 ? void 0 : t2.props[Me];
      return i2 || [];
    }
    getEventToSurveys() {
      return this.eventToSurveys;
    }
    _getActionMatcher() {
      return this.actionMatcher;
    }
  }
  W(po, "SURVEY_SHOWN_EVENT_NAME", "survey shown");
  var _o = B("[Surveys]"), vo = { icontains: (e2, t2) => e2.some((e3) => t2.toLowerCase().includes(e3.toLowerCase())), not_icontains: (e2, t2) => e2.every((e3) => !t2.toLowerCase().includes(e3.toLowerCase())), regex: (e2, t2) => e2.some((e3) => uo(t2, e3)), not_regex: (e2, t2) => e2.every((e3) => !uo(t2, e3)), exact: (e2, t2) => e2.some((e3) => t2 === e3), is_not: (e2, t2) => e2.every((e3) => t2 !== e3) };
  function go(e2) {
    return null != e2 ? e2 : "icontains";
  }
  class fo {
    constructor(e2) {
      W(this, "_isFetchingSurveys", false), W(this, "_isInitializingSurveys", false), W(this, "_surveyCallbacks", []), this.instance = e2, this._surveyEventReceiver = null;
    }
    onRemoteConfig(e2) {
      var t2 = e2.surveys;
      if (O(t2)) return _o.warn("Decide not loaded yet. Not loading surveys.");
      var i2 = x(t2);
      this._hasSurveys = i2 ? t2.length > 0 : t2, _o.info("decide response received, hasSurveys: ".concat(this._hasSurveys)), this._hasSurveys && this.loadIfEnabled();
    }
    reset() {
      localStorage.removeItem("lastSeenSurveyDate");
      var e2 = (() => {
        for (var e3 = [], t2 = 0; t2 < localStorage.length; t2++) {
          var i2 = localStorage.key(t2);
          null != i2 && i2.startsWith("seenSurvey_") && e3.push(i2);
        }
        return e3;
      })();
      e2.forEach((e3) => localStorage.removeItem(e3));
    }
    loadIfEnabled() {
      if (!this._surveyManager) if (this._isInitializingSurveys) _o.info("Already initializing surveys, skipping...");
      else if (this.instance.config.disable_surveys) _o.info("Disabled. Not loading surveys.");
      else {
        var e2 = null == p ? void 0 : p.__PosthogExtensions__;
        if (e2) if (this._hasSurveys) {
          this._isInitializingSurveys = true;
          try {
            var t2 = e2.generateSurveys;
            if (t2) this._surveyManager = t2(this.instance), this._isInitializingSurveys = false, this._surveyEventReceiver = new po(this.instance), _o.info("Surveys loaded successfully"), this._notifySurveyCallbacks({ isLoaded: true });
            else {
              var i2 = e2.loadExternalDependency;
              if (i2) i2(this.instance, "surveys", (t3) => {
                if (t3 || !e2.generateSurveys) return _o.error("Could not load surveys script", t3), void (this._isInitializingSurveys = false);
                this._surveyManager = e2.generateSurveys(this.instance), this._isInitializingSurveys = false, this._surveyEventReceiver = new po(this.instance), _o.info("Surveys loaded successfully"), this._notifySurveyCallbacks({ isLoaded: true });
              });
              else {
                var r2 = "PostHog loadExternalDependency extension not found. Cannot load remote config.";
                _o.error(r2), this._isInitializingSurveys = false, this._notifySurveyCallbacks({ isLoaded: false, error: r2 });
              }
            }
          } catch (e3) {
            throw _o.error("Error initializing surveys", e3), this._isInitializingSurveys = false, this._notifySurveyCallbacks({ isLoaded: false, error: "Error initializing surveys" }), e3;
          }
        } else _o.info("No surveys to load.");
        else _o.error("PostHog Extensions not found.");
      }
    }
    onSurveysLoaded(e2) {
      return this._surveyCallbacks.push(e2), this._surveyManager && this._notifySurveyCallbacks({ isLoaded: true }), () => {
        this._surveyCallbacks = this._surveyCallbacks.filter((t2) => t2 !== e2);
      };
    }
    getSurveys(e2) {
      var t2 = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      if (this.instance.config.disable_surveys) return _o.info("Disabled. Not loading surveys."), e2([]);
      var i2 = this.instance.get_property(Oe);
      if (i2 && !t2) return e2(i2, { isLoaded: true });
      if (this._isFetchingSurveys) return e2([], { isLoaded: false, error: "Surveys are already being loaded" });
      try {
        this._isFetchingSurveys = true, this.instance._send_request({ url: this.instance.requestRouter.endpointFor("api", "/api/surveys/?token=".concat(this.instance.config.token)), method: "GET", timeout: this.instance.config.surveys_request_timeout_ms, callback: (t3) => {
          var i3;
          this._isFetchingSurveys = false;
          var r2 = t3.statusCode;
          if (200 !== r2 || !t3.json) {
            var n2 = "Surveys API could not be loaded, status: ".concat(r2);
            return _o.error(n2), e2([], { isLoaded: false, error: n2 });
          }
          var s2, o2 = t3.json.surveys || [], a2 = o2.filter((e3) => {
            var t4, i4, r3, n3, s3, o3, a3, l2, u2, c2, d2, h2;
            return (null === (t4 = e3.conditions) || void 0 === t4 ? void 0 : t4.events) && (null === (i4 = e3.conditions) || void 0 === i4 || null === (r3 = i4.events) || void 0 === r3 ? void 0 : r3.values) && (null === (n3 = e3.conditions) || void 0 === n3 || null === (s3 = n3.events) || void 0 === s3 || null === (o3 = s3.values) || void 0 === o3 ? void 0 : o3.length) > 0 || (null === (a3 = e3.conditions) || void 0 === a3 ? void 0 : a3.actions) && (null === (l2 = e3.conditions) || void 0 === l2 || null === (u2 = l2.actions) || void 0 === u2 ? void 0 : u2.values) && (null === (c2 = e3.conditions) || void 0 === c2 || null === (d2 = c2.actions) || void 0 === d2 || null === (h2 = d2.values) || void 0 === h2 ? void 0 : h2.length) > 0;
          });
          a2.length > 0 && (null === (s2 = this._surveyEventReceiver) || void 0 === s2 || s2.register(a2));
          return null === (i3 = this.instance.persistence) || void 0 === i3 || i3.register({ [Oe]: o2 }), e2(o2, { isLoaded: true });
        } });
      } catch (e3) {
        throw this._isFetchingSurveys = false, e3;
      }
    }
    _notifySurveyCallbacks(e2) {
      for (var t2 of this._surveyCallbacks) try {
        e2.isLoaded ? this.getSurveys(t2) : t2([], e2);
      } catch (e3) {
        _o.error("Error in survey callback", e3);
      }
    }
    isSurveyFeatureFlagEnabled(e2) {
      return !e2 || this.instance.featureFlags.isFeatureEnabled(e2);
    }
    getActiveMatchingSurveys(e2) {
      var i2 = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      this.getSurveys((i3) => {
        var r2, n2 = i3.filter((e3) => !(!e3.start_date || e3.end_date)).filter((e3) => {
          var i4;
          if (!e3.conditions) return true;
          var r3 = function(e4) {
            var i5, r4, n4;
            if (null === (i5 = e4.conditions) || void 0 === i5 || !i5.url) return true;
            var s4 = null == t$1 || null === (r4 = t$1.location) || void 0 === r4 ? void 0 : r4.href;
            if (!s4) return false;
            var o3 = [e4.conditions.url];
            return vo[go(null === (n4 = e4.conditions) || void 0 === n4 ? void 0 : n4.urlMatchType)](o3, s4);
          }(e3), n3 = null === (i4 = e3.conditions) || void 0 === i4 || !i4.selector || (null == a$1 ? void 0 : a$1.querySelector(e3.conditions.selector)), s3 = function(e4) {
            var t2, i5, r4;
            if (null === (t2 = e4.conditions) || void 0 === t2 || !t2.deviceTypes || 0 === (null === (i5 = e4.conditions) || void 0 === i5 ? void 0 : i5.deviceTypes.length)) return true;
            if (!h) return false;
            var n4 = hs.deviceType(h);
            return vo[go(null === (r4 = e4.conditions) || void 0 === r4 ? void 0 : r4.deviceTypesMatchType)](e4.conditions.deviceTypes, n4);
          }(e3);
          return r3 && n3 && s3;
        }), s2 = null === (r2 = this._surveyEventReceiver) || void 0 === r2 ? void 0 : r2.getSurveys(), o2 = n2.filter((e3) => {
          var t2, i4, r3, n3, o3, a2, l2, u2, c2;
          if (!(e3.linked_flag_key || e3.targeting_flag_key || e3.internal_targeting_flag_key || null !== (t2 = e3.feature_flag_keys) && void 0 !== t2 && t2.length)) return true;
          var d2 = this.isSurveyFeatureFlagEnabled(e3.linked_flag_key), h2 = this.isSurveyFeatureFlagEnabled(e3.targeting_flag_key), p2 = (null !== (i4 = null === (r3 = e3.conditions) || void 0 === r3 || null === (n3 = r3.events) || void 0 === n3 || null === (o3 = n3.values) || void 0 === o3 ? void 0 : o3.length) && void 0 !== i4 ? i4 : 0) > 0, _2 = (null !== (a2 = null === (l2 = e3.conditions) || void 0 === l2 || null === (u2 = l2.actions) || void 0 === u2 || null === (c2 = u2.values) || void 0 === c2 ? void 0 : c2.length) && void 0 !== a2 ? a2 : 0) > 0, v2 = !p2 && !_2 || (null == s2 ? void 0 : s2.includes(e3.id)), g3 = this._canActivateRepeatedly(e3) || this.isSurveyFeatureFlagEnabled(e3.internal_targeting_flag_key), f2 = this.checkFlags(e3);
          return d2 && h2 && g3 && v2 && f2;
        });
        return e2(o2);
      }, i2);
    }
    checkFlags(e2) {
      var t2;
      return null === (t2 = e2.feature_flag_keys) || void 0 === t2 || !t2.length || e2.feature_flag_keys.every((e3) => {
        var { key: t3, value: i2 } = e3;
        return !t3 || !i2 || this.instance.featureFlags.isFeatureEnabled(i2);
      });
    }
    _canActivateRepeatedly(e2) {
      var t2;
      return O(null === (t2 = p.__PosthogExtensions__) || void 0 === t2 ? void 0 : t2.canActivateRepeatedly) ? (_o.warn("init was not called"), false) : p.__PosthogExtensions__.canActivateRepeatedly(e2);
    }
    canRenderSurvey(e2) {
      O(this._surveyManager) ? _o.warn("init was not called") : this.getSurveys((t2) => {
        var i2 = t2.filter((t3) => t3.id === e2)[0];
        this._surveyManager.canRenderSurvey(i2);
      });
    }
    renderSurvey(e2, t2) {
      O(this._surveyManager) ? _o.warn("init was not called") : this.getSurveys((i2) => {
        var r2 = i2.filter((t3) => t3.id === e2)[0];
        this._surveyManager.renderSurvey(r2, null == a$1 ? void 0 : a$1.querySelector(t2));
      });
    }
  }
  var mo = B("[RateLimiter]");
  class yo {
    constructor(e2) {
      var t2, i2;
      W(this, "serverLimits", {}), W(this, "lastEventRateLimited", false), W(this, "checkForLimiting", (e3) => {
        var t3 = e3.text;
        if (t3 && t3.length) try {
          (JSON.parse(t3).quota_limited || []).forEach((e4) => {
            mo.info("".concat(e4 || "events", " is quota limited.")), this.serverLimits[e4] = (/* @__PURE__ */ new Date()).getTime() + 6e4;
          });
        } catch (e4) {
          return void mo.warn('could not rate limit - continuing. Error: "'.concat(null == e4 ? void 0 : e4.message, '"'), { text: t3 });
        }
      }), this.instance = e2, this.captureEventsPerSecond = (null === (t2 = e2.config.rate_limiting) || void 0 === t2 ? void 0 : t2.events_per_second) || 10, this.captureEventsBurstLimit = Math.max((null === (i2 = e2.config.rate_limiting) || void 0 === i2 ? void 0 : i2.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond), this.lastEventRateLimited = this.clientRateLimitContext(true).isRateLimited;
    }
    clientRateLimitContext() {
      var e2, t2, i2, r2 = arguments.length > 0 && void 0 !== arguments[0] && arguments[0], n2 = (/* @__PURE__ */ new Date()).getTime(), s2 = null !== (e2 = null === (t2 = this.instance.persistence) || void 0 === t2 ? void 0 : t2.get_property(qe)) && void 0 !== e2 ? e2 : { tokens: this.captureEventsBurstLimit, last: n2 };
      s2.tokens += (n2 - s2.last) / 1e3 * this.captureEventsPerSecond, s2.last = n2, s2.tokens > this.captureEventsBurstLimit && (s2.tokens = this.captureEventsBurstLimit);
      var o2 = s2.tokens < 1;
      return o2 || r2 || (s2.tokens = Math.max(0, s2.tokens - 1)), !o2 || this.lastEventRateLimited || r2 || this.instance.capture("$$client_ingestion_warning", { $$client_ingestion_warning_message: "posthog-js client rate limited. Config is set to ".concat(this.captureEventsPerSecond, " events per second and ").concat(this.captureEventsBurstLimit, " events burst limit.") }, { skip_client_rate_limiting: true }), this.lastEventRateLimited = o2, null === (i2 = this.instance.persistence) || void 0 === i2 || i2.set_property(qe, s2), { isRateLimited: o2, remainingTokens: s2.tokens };
    }
    isServerRateLimited(e2) {
      var t2 = this.serverLimits[e2 || "events"] || false;
      return false !== t2 && (/* @__PURE__ */ new Date()).getTime() < t2;
    }
  }
  var bo = B("[RemoteConfig]");
  class wo {
    constructor(e2) {
      this.instance = e2;
    }
    get remoteConfig() {
      var e2, t2;
      return null === (e2 = p._POSTHOG_REMOTE_CONFIG) || void 0 === e2 || null === (t2 = e2[this.instance.config.token]) || void 0 === t2 ? void 0 : t2.config;
    }
    _loadRemoteConfigJs(e2) {
      var t2, i2, r2;
      null !== (t2 = p.__PosthogExtensions__) && void 0 !== t2 && t2.loadExternalDependency ? null === (i2 = p.__PosthogExtensions__) || void 0 === i2 || null === (r2 = i2.loadExternalDependency) || void 0 === r2 || r2.call(i2, this.instance, "remote-config", () => e2(this.remoteConfig)) : (bo.error("PostHog Extensions not found. Cannot load remote config."), e2());
    }
    _loadRemoteConfigJSON(e2) {
      this.instance._send_request({ method: "GET", url: this.instance.requestRouter.endpointFor("assets", "/array/".concat(this.instance.config.token, "/config")), callback: (t2) => {
        e2(t2.json);
      } });
    }
    load() {
      try {
        if (this.remoteConfig) return bo.info("Using preloaded remote config", this.remoteConfig), void this.onRemoteConfig(this.remoteConfig);
        if (this.instance.config.advanced_disable_decide) return void bo.warn("Remote config is disabled. Falling back to local config.");
        this._loadRemoteConfigJs((e2) => {
          if (!e2) return bo.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((e3) => {
            this.onRemoteConfig(e3);
          });
          this.onRemoteConfig(e2);
        });
      } catch (e2) {
        bo.error("Error loading remote config", e2);
      }
    }
    onRemoteConfig(e2) {
      e2 ? this.instance.config.__preview_remote_config ? (this.instance._onRemoteConfig(e2), false !== e2.hasFeatureFlags && this.instance.featureFlags.ensureFlagsLoaded()) : bo.info("__preview_remote_config is disabled. Logging config instead", e2) : bo.error("Failed to fetch remote config from PostHog.");
    }
  }
  var So = function(e2) {
    var t2, i2, r2, n2, s2 = "";
    for (t2 = i2 = 0, r2 = (e2 = (e2 + "").replace(/\r\n/g, "\n").replace(/\r/g, "\n")).length, n2 = 0; n2 < r2; n2++) {
      var o2 = e2.charCodeAt(n2), a2 = null;
      o2 < 128 ? i2++ : a2 = o2 > 127 && o2 < 2048 ? String.fromCharCode(o2 >> 6 | 192, 63 & o2 | 128) : String.fromCharCode(o2 >> 12 | 224, o2 >> 6 & 63 | 128, 63 & o2 | 128), $(a2) || (i2 > t2 && (s2 += e2.substring(t2, i2)), s2 += a2, t2 = i2 = n2 + 1);
    }
    return i2 > t2 && (s2 += e2.substring(t2, e2.length)), s2;
  }, ko = !!c || !!u, Eo = "text/plain", xo = (e2, t2) => {
    var [i2, r2] = e2.split("?"), n2 = z({}, t2);
    null == r2 || r2.split("&").forEach((e3) => {
      var [t3] = e3.split("=");
      delete n2[t3];
    });
    var s2 = kt(n2);
    return s2 = s2 ? (r2 ? r2 + "&" : "") + s2 : r2, "".concat(i2, "?").concat(s2);
  }, Io = (e2, t2) => JSON.stringify(e2, (e3, t3) => "bigint" == typeof t3 ? t3.toString() : t3, t2), Co = (t2) => {
    var { data: i2, compression: r2 } = t2;
    if (i2) {
      if (r2 === e$1.GZipJS) {
        var n2 = $r(Or(Io(i2)), { mtime: 0 }), s2 = new Blob([n2], { type: Eo });
        return { contentType: Eo, body: s2, estimatedSize: s2.size };
      }
      if (r2 === e$1.Base64) {
        var o2 = function(e2) {
          var t3, i3, r3, n3, s3, o3 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", a3 = 0, l3 = 0, u2 = "", c2 = [];
          if (!e2) return e2;
          e2 = So(e2);
          do {
            t3 = (s3 = e2.charCodeAt(a3++) << 16 | e2.charCodeAt(a3++) << 8 | e2.charCodeAt(a3++)) >> 18 & 63, i3 = s3 >> 12 & 63, r3 = s3 >> 6 & 63, n3 = 63 & s3, c2[l3++] = o3.charAt(t3) + o3.charAt(i3) + o3.charAt(r3) + o3.charAt(n3);
          } while (a3 < e2.length);
          switch (u2 = c2.join(""), e2.length % 3) {
            case 1:
              u2 = u2.slice(0, -2) + "==";
              break;
            case 2:
              u2 = u2.slice(0, -1) + "=";
          }
          return u2;
        }(Io(i2)), a2 = ((e2) => "data=" + encodeURIComponent("string" == typeof e2 ? e2 : Io(e2)))(o2);
        return { contentType: "application/x-www-form-urlencoded", body: a2, estimatedSize: new Blob([a2]).size };
      }
      var l2 = Io(i2);
      return { contentType: "application/json", body: l2, estimatedSize: new Blob([l2]).size };
    }
  }, Po = [];
  u && Po.push({ transport: "fetch", method: (e2) => {
    var t2, i2, { contentType: r2, body: n2, estimatedSize: s2 } = null !== (t2 = Co(e2)) && void 0 !== t2 ? t2 : {}, o2 = new Headers();
    Y(e2.headers, function(e3, t3) {
      o2.append(t3, e3);
    }), r2 && o2.append("Content-Type", r2);
    var a2 = e2.url, l2 = null;
    if (d) {
      var c2 = new d();
      l2 = { signal: c2.signal, timeout: setTimeout(() => c2.abort(), e2.timeout) };
    }
    u(a2, z({ method: (null == e2 ? void 0 : e2.method) || "GET", headers: o2, keepalive: "POST" === e2.method && (s2 || 0) < 52428.8, body: n2, signal: null === (i2 = l2) || void 0 === i2 ? void 0 : i2.signal }, e2.fetchOptions)).then((t3) => t3.text().then((i3) => {
      var r3, n3 = { statusCode: t3.status, text: i3 };
      if (200 === t3.status) try {
        n3.json = JSON.parse(i3);
      } catch (e3) {
        N.error(e3);
      }
      null === (r3 = e2.callback) || void 0 === r3 || r3.call(e2, n3);
    })).catch((t3) => {
      var i3;
      N.error(t3), null === (i3 = e2.callback) || void 0 === i3 || i3.call(e2, { statusCode: 0, text: t3 });
    }).finally(() => l2 ? clearTimeout(l2.timeout) : null);
  } }), c && Po.push({ transport: "XHR", method: (e2) => {
    var t2, i2 = new c();
    i2.open(e2.method || "GET", e2.url, true);
    var { contentType: r2, body: n2 } = null !== (t2 = Co(e2)) && void 0 !== t2 ? t2 : {};
    Y(e2.headers, function(e3, t3) {
      i2.setRequestHeader(t3, e3);
    }), r2 && i2.setRequestHeader("Content-Type", r2), e2.timeout && (i2.timeout = e2.timeout), i2.withCredentials = true, i2.onreadystatechange = () => {
      if (4 === i2.readyState) {
        var t3, r3 = { statusCode: i2.status, text: i2.responseText };
        if (200 === i2.status) try {
          r3.json = JSON.parse(i2.responseText);
        } catch (e3) {
        }
        null === (t3 = e2.callback) || void 0 === t3 || t3.call(e2, r3);
      }
    }, i2.send(n2);
  } }), null != o && o.sendBeacon && Po.push({ transport: "sendBeacon", method: (e2) => {
    var t2 = xo(e2.url, { beacon: "1" });
    try {
      var i2, { contentType: r2, body: n2 } = null !== (i2 = Co(e2)) && void 0 !== i2 ? i2 : {}, s2 = "string" == typeof n2 ? new Blob([n2], { type: r2 }) : n2;
      o.sendBeacon(t2, s2);
    } catch (e3) {
    }
  } });
  var Fo = 3e3;
  class To {
    constructor(e2, t2) {
      W(this, "isPaused", true), W(this, "queue", []), this.flushTimeoutMs = Ji((null == t2 ? void 0 : t2.flush_interval_ms) || Fo, 250, 5e3, "flush interval", Fo), this.sendRequest = e2;
    }
    enqueue(e2) {
      this.queue.push(e2), this.flushTimeout || this.setFlushTimeout();
    }
    unload() {
      this.clearFlushTimeout();
      var e2 = this.queue.length > 0 ? this.formatQueue() : {}, t2 = Object.values(e2), i2 = [...t2.filter((e3) => 0 === e3.url.indexOf("/e")), ...t2.filter((e3) => 0 !== e3.url.indexOf("/e"))];
      i2.map((e3) => {
        this.sendRequest(z(z({}, e3), {}, { transport: "sendBeacon" }));
      });
    }
    enable() {
      this.isPaused = false, this.setFlushTimeout();
    }
    setFlushTimeout() {
      var e2 = this;
      this.isPaused || (this.flushTimeout = setTimeout(() => {
        if (this.clearFlushTimeout(), this.queue.length > 0) {
          var t2 = this.formatQueue(), i2 = function(i3) {
            var r3 = t2[i3], n2 = (/* @__PURE__ */ new Date()).getTime();
            r3.data && x(r3.data) && Y(r3.data, (e3) => {
              e3.offset = Math.abs(e3.timestamp - n2), delete e3.timestamp;
            }), e2.sendRequest(r3);
          };
          for (var r2 in t2) i2(r2);
        }
      }, this.flushTimeoutMs));
    }
    clearFlushTimeout() {
      clearTimeout(this.flushTimeout), this.flushTimeout = void 0;
    }
    formatQueue() {
      var e2 = {};
      return Y(this.queue, (t2) => {
        var i2, r2 = t2, n2 = (r2 ? r2.batchKey : null) || r2.url;
        F(e2[n2]) && (e2[n2] = z(z({}, r2), {}, { data: [] })), null === (i2 = e2[n2].data) || void 0 === i2 || i2.push(r2.data);
      }), this.queue = [], e2;
    }
  }
  var Ro = ["retriesPerformedSoFar"];
  class $o {
    constructor(e2) {
      W(this, "isPolling", false), W(this, "pollIntervalMs", 3e3), W(this, "queue", []), this.instance = e2, this.queue = [], this.areWeOnline = true, !F(t$1) && "onLine" in t$1.navigator && (this.areWeOnline = t$1.navigator.onLine, oe(t$1, "online", () => {
        this.areWeOnline = true, this.flush();
      }), oe(t$1, "offline", () => {
        this.areWeOnline = false;
      }));
    }
    retriableRequest(e2) {
      var { retriesPerformedSoFar: t2 } = e2, i2 = V(e2, Ro);
      M(t2) && t2 > 0 && (i2.url = xo(i2.url, { retry_count: t2 })), this.instance._send_request(z(z({}, i2), {}, { callback: (e3) => {
        var r2;
        200 !== e3.statusCode && (e3.statusCode < 400 || e3.statusCode >= 500) && (null != t2 ? t2 : 0) < 10 ? this.enqueue(z({ retriesPerformedSoFar: t2 }, i2)) : null === (r2 = i2.callback) || void 0 === r2 || r2.call(i2, e3);
      } }));
    }
    enqueue(e2) {
      var t2 = e2.retriesPerformedSoFar || 0;
      e2.retriesPerformedSoFar = t2 + 1;
      var i2 = function(e3) {
        var t3 = 3e3 * Math.pow(2, e3), i3 = t3 / 2, r3 = Math.min(18e5, t3), n3 = (Math.random() - 0.5) * (r3 - i3);
        return Math.ceil(r3 + n3);
      }(t2), r2 = Date.now() + i2;
      this.queue.push({ retryAt: r2, requestOptions: e2 });
      var n2 = "Enqueued failed request for retry in ".concat(i2);
      navigator.onLine || (n2 += " (Browser is offline)"), N.warn(n2), this.isPolling || (this.isPolling = true, this.poll());
    }
    poll() {
      this.poller && clearTimeout(this.poller), this.poller = setTimeout(() => {
        this.areWeOnline && this.queue.length > 0 && this.flush(), this.poll();
      }, this.pollIntervalMs);
    }
    flush() {
      var e2 = Date.now(), t2 = [], i2 = this.queue.filter((i3) => i3.retryAt < e2 || (t2.push(i3), false));
      if (this.queue = t2, i2.length > 0) for (var { requestOptions: r2 } of i2) this.retriableRequest(r2);
    }
    unload() {
      for (var { requestOptions: e2 } of (this.poller && (clearTimeout(this.poller), this.poller = void 0), this.queue)) try {
        this.instance._send_request(z(z({}, e2), {}, { transport: "sendBeacon" }));
      } catch (e3) {
        N.error(e3);
      }
      this.queue = [];
    }
  }
  class Oo {
    constructor(e2) {
      W(this, "_updateScrollData", () => {
        var e3, t2, i2, r2;
        this.context || (this.context = {});
        var n2 = this.scrollElement(), s2 = this.scrollY(), o2 = n2 ? Math.max(0, n2.scrollHeight - n2.clientHeight) : 0, a2 = s2 + ((null == n2 ? void 0 : n2.clientHeight) || 0), l2 = (null == n2 ? void 0 : n2.scrollHeight) || 0;
        this.context.lastScrollY = Math.ceil(s2), this.context.maxScrollY = Math.max(s2, null !== (e3 = this.context.maxScrollY) && void 0 !== e3 ? e3 : 0), this.context.maxScrollHeight = Math.max(o2, null !== (t2 = this.context.maxScrollHeight) && void 0 !== t2 ? t2 : 0), this.context.lastContentY = a2, this.context.maxContentY = Math.max(a2, null !== (i2 = this.context.maxContentY) && void 0 !== i2 ? i2 : 0), this.context.maxContentHeight = Math.max(l2, null !== (r2 = this.context.maxContentHeight) && void 0 !== r2 ? r2 : 0);
      }), this.instance = e2;
    }
    getContext() {
      return this.context;
    }
    resetContext() {
      var e2 = this.context;
      return setTimeout(this._updateScrollData, 0), e2;
    }
    startMeasuringScrollPosition() {
      oe(t$1, "scroll", this._updateScrollData, { capture: true }), oe(t$1, "scrollend", this._updateScrollData, { capture: true }), oe(t$1, "resize", this._updateScrollData);
    }
    scrollElement() {
      if (!this.instance.config.scroll_root_selector) return null == t$1 ? void 0 : t$1.document.documentElement;
      var e2 = x(this.instance.config.scroll_root_selector) ? this.instance.config.scroll_root_selector : [this.instance.config.scroll_root_selector];
      for (var i2 of e2) {
        var r2 = null == t$1 ? void 0 : t$1.document.querySelector(i2);
        if (r2) return r2;
      }
    }
    scrollY() {
      if (this.instance.config.scroll_root_selector) {
        var e2 = this.scrollElement();
        return e2 && e2.scrollTop || 0;
      }
      return t$1 && (t$1.scrollY || t$1.pageYOffset || t$1.document.documentElement.scrollTop) || 0;
    }
    scrollX() {
      if (this.instance.config.scroll_root_selector) {
        var e2 = this.scrollElement();
        return e2 && e2.scrollLeft || 0;
      }
      return t$1 && (t$1.scrollX || t$1.pageXOffset || t$1.document.documentElement.scrollLeft) || 0;
    }
  }
  var Mo = (e2) => hs.personInfo({ maskPersonalDataProperties: null == e2 ? void 0 : e2.config.mask_personal_data_properties, customPersonalDataProperties: null == e2 ? void 0 : e2.config.custom_personal_data_properties });
  class Ao {
    constructor(e2, t2, i2, r2) {
      W(this, "_onSessionIdCallback", (e3) => {
        var t3 = this._getStored();
        if (!t3 || t3.sessionId !== e3) {
          var i3 = { sessionId: e3, props: this._sessionSourceParamGenerator(this.instance) };
          this._persistence.register({ [De]: i3 });
        }
      }), this.instance = e2, this._sessionIdManager = t2, this._persistence = i2, this._sessionSourceParamGenerator = r2 || Mo, this._sessionIdManager.onSessionId(this._onSessionIdCallback);
    }
    _getStored() {
      return this._persistence.props[De];
    }
    getSetOnceProps() {
      var e2, t2 = null === (e2 = this._getStored()) || void 0 === e2 ? void 0 : e2.props;
      return t2 ? "r" in t2 ? hs.personPropsFromInfo(t2) : { $referring_domain: t2.referringDomain, $pathname: t2.initialPathName, utm_source: t2.utm_source, utm_campaign: t2.utm_campaign, utm_medium: t2.utm_medium, utm_content: t2.utm_content, utm_term: t2.utm_term } : {};
    }
    getSessionProps() {
      var e2 = {};
      return Y(te(this.getSetOnceProps()), (t2, i2) => {
        "$current_url" === i2 && (i2 = "url"), e2["$session_entry_".concat(b(i2))] = t2;
      }), e2;
    }
  }
  var Lo = B("[SessionId]");
  class Do {
    constructor(e2, t2, i2) {
      var r2;
      if (W(this, "_sessionIdChangedHandlers", []), !e2.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
      if (e2.config.__preview_experimental_cookieless_mode) throw new Error("SessionIdManager cannot be used with __preview_experimental_cookieless_mode");
      this.config = e2.config, this.persistence = e2.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._sessionActivityTimestamp = null, this._sessionIdGenerator = t2 || Nt, this._windowIdGenerator = i2 || Nt;
      var n2 = this.config.persistence_name || this.config.token, s2 = this.config.session_idle_timeout_seconds || 1800;
      if (this._sessionTimeoutMs = 1e3 * Ji(s2, 60, 36e3, "session_idle_timeout_seconds", 1800), e2.register({ $configured_session_timeout_ms: this._sessionTimeoutMs }), this.resetIdleTimer(), this._window_id_storage_key = "ph_" + n2 + "_window_id", this._primary_window_exists_storage_key = "ph_" + n2 + "_primary_window_exists", this._canUseSessionStorage()) {
        var o2 = ei.parse(this._window_id_storage_key), a2 = ei.parse(this._primary_window_exists_storage_key);
        o2 && !a2 ? this._windowId = o2 : ei.remove(this._window_id_storage_key), ei.set(this._primary_window_exists_storage_key, true);
      }
      if (null !== (r2 = this.config.bootstrap) && void 0 !== r2 && r2.sessionID) try {
        var l2 = ((e3) => {
          var t3 = e3.replace(/-/g, "");
          if (32 !== t3.length) throw new Error("Not a valid UUID");
          if ("7" !== t3[12]) throw new Error("Not a UUIDv7");
          return parseInt(t3.substring(0, 12), 16);
        })(this.config.bootstrap.sessionID);
        this._setSessionId(this.config.bootstrap.sessionID, (/* @__PURE__ */ new Date()).getTime(), l2);
      } catch (e3) {
        Lo.error("Invalid sessionID in bootstrap", e3);
      }
      this._listenToReloadWindow();
    }
    get sessionTimeoutMs() {
      return this._sessionTimeoutMs;
    }
    onSessionId(e2) {
      return F(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(e2), this._sessionId && e2(this._sessionId, this._windowId), () => {
        this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((t2) => t2 !== e2);
      };
    }
    _canUseSessionStorage() {
      return "memory" !== this.config.persistence && !this.persistence.disabled && ei.is_supported();
    }
    _setWindowId(e2) {
      e2 !== this._windowId && (this._windowId = e2, this._canUseSessionStorage() && ei.set(this._window_id_storage_key, e2));
    }
    _getWindowId() {
      return this._windowId ? this._windowId : this._canUseSessionStorage() ? ei.parse(this._window_id_storage_key) : null;
    }
    _setSessionId(e2, t2, i2) {
      e2 === this._sessionId && t2 === this._sessionActivityTimestamp && i2 === this._sessionStartTimestamp || (this._sessionStartTimestamp = i2, this._sessionActivityTimestamp = t2, this._sessionId = e2, this.persistence.register({ [Ee]: [t2, e2, i2] }));
    }
    _getSessionId() {
      if (this._sessionId && this._sessionActivityTimestamp && this._sessionStartTimestamp) return [this._sessionActivityTimestamp, this._sessionId, this._sessionStartTimestamp];
      var e2 = this.persistence.props[Ee];
      return x(e2) && 2 === e2.length && e2.push(e2[0]), e2 || [0, null, 0];
    }
    resetSessionId() {
      this._setSessionId(null, null, null);
    }
    _listenToReloadWindow() {
      oe(t$1, "beforeunload", () => {
        this._canUseSessionStorage() && ei.remove(this._primary_window_exists_storage_key);
      }, { capture: false });
    }
    checkAndGetSessionAndWindowId() {
      var e2 = arguments.length > 0 && void 0 !== arguments[0] && arguments[0], t2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (this.config.__preview_experimental_cookieless_mode) throw new Error("checkAndGetSessionAndWindowId should not be called in __preview_experimental_cookieless_mode");
      var i2 = t2 || (/* @__PURE__ */ new Date()).getTime(), [r2, n2, s2] = this._getSessionId(), o2 = this._getWindowId(), a2 = M(s2) && s2 > 0 && Math.abs(i2 - s2) > 864e5, l2 = false, u2 = !n2, c2 = !e2 && Math.abs(i2 - r2) > this.sessionTimeoutMs;
      u2 || c2 || a2 ? (n2 = this._sessionIdGenerator(), o2 = this._windowIdGenerator(), Lo.info("new session ID generated", { sessionId: n2, windowId: o2, changeReason: { noSessionId: u2, activityTimeout: c2, sessionPastMaximumLength: a2 } }), s2 = i2, l2 = true) : o2 || (o2 = this._windowIdGenerator(), l2 = true);
      var d2 = 0 === r2 || !e2 || a2 ? i2 : r2, h2 = 0 === s2 ? (/* @__PURE__ */ new Date()).getTime() : s2;
      return this._setWindowId(o2), this._setSessionId(n2, d2, h2), e2 || this.resetIdleTimer(), l2 && this._sessionIdChangedHandlers.forEach((e3) => e3(n2, o2, l2 ? { noSessionId: u2, activityTimeout: c2, sessionPastMaximumLength: a2 } : void 0)), { sessionId: n2, windowId: o2, sessionStartTimestamp: h2, changeReason: l2 ? { noSessionId: u2, activityTimeout: c2, sessionPastMaximumLength: a2 } : void 0, lastActivityTimestamp: r2 };
    }
    resetIdleTimer() {
      clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout(() => {
        this.resetSessionId();
      }, 1.1 * this.sessionTimeoutMs);
    }
  }
  var qo = ["$set_once", "$set"], No = B("[SiteApps]");
  class Bo {
    constructor(e2) {
      this.instance = e2, this.bufferedInvocations = [], this.apps = {};
    }
    get isEnabled() {
      return !!this.instance.config.opt_in_site_apps;
    }
    eventCollector(e2, t2) {
      if (t2) {
        var i2 = this.globalsForEvent(t2);
        this.bufferedInvocations.push(i2), this.bufferedInvocations.length > 1e3 && (this.bufferedInvocations = this.bufferedInvocations.slice(10));
      }
    }
    get siteAppLoaders() {
      var e2, t2;
      return null === (e2 = p._POSTHOG_REMOTE_CONFIG) || void 0 === e2 || null === (t2 = e2[this.instance.config.token]) || void 0 === t2 ? void 0 : t2.siteApps;
    }
    init() {
      if (this.isEnabled) {
        var e2 = this.instance._addCaptureHook(this.eventCollector.bind(this));
        this.stopBuffering = () => {
          e2(), this.bufferedInvocations = [], this.stopBuffering = void 0;
        };
      }
    }
    globalsForEvent(e2) {
      var t2, i2, r2, n2, s2, o2, a2;
      if (!e2) throw new Error("Event payload is required");
      var l2 = {}, u2 = this.instance.get_property("$groups") || [], c2 = this.instance.get_property("$stored_group_properties") || {};
      for (var [d2, h2] of Object.entries(c2)) l2[d2] = { id: u2[d2], type: d2, properties: h2 };
      var { $set_once: p2, $set: _2 } = e2;
      return { event: z(z({}, V(e2, qo)), {}, { properties: z(z(z({}, e2.properties), _2 ? { $set: z(z({}, null !== (t2 = null === (i2 = e2.properties) || void 0 === i2 ? void 0 : i2.$set) && void 0 !== t2 ? t2 : {}), _2) } : {}), p2 ? { $set_once: z(z({}, null !== (r2 = null === (n2 = e2.properties) || void 0 === n2 ? void 0 : n2.$set_once) && void 0 !== r2 ? r2 : {}), p2) } : {}), elements_chain: null !== (s2 = null === (o2 = e2.properties) || void 0 === o2 ? void 0 : o2.$elements_chain) && void 0 !== s2 ? s2 : "", distinct_id: null === (a2 = e2.properties) || void 0 === a2 ? void 0 : a2.distinct_id }), person: { properties: this.instance.get_property("$stored_person_properties") }, groups: l2 };
    }
    setupSiteApp(e2) {
      var t2 = this.apps[e2.id], i2 = () => {
        var i3;
        (!t2.errored && this.bufferedInvocations.length && (No.info("Processing ".concat(this.bufferedInvocations.length, " events for site app with id ").concat(e2.id)), this.bufferedInvocations.forEach((e3) => {
          var i4;
          return null === (i4 = t2.processEvent) || void 0 === i4 ? void 0 : i4.call(t2, e3);
        }), t2.processedBuffer = true), Object.values(this.apps).every((e3) => e3.processedBuffer || e3.errored)) && (null === (i3 = this.stopBuffering) || void 0 === i3 || i3.call(this));
      }, r2 = false, n2 = (n3) => {
        t2.errored = !n3, t2.loaded = true, No.info("Site app with id ".concat(e2.id, " ").concat(n3 ? "loaded" : "errored")), r2 && i2();
      };
      try {
        var { processEvent: s2 } = e2.init({ posthog: this.instance, callback: (e3) => {
          n2(e3);
        } });
        s2 && (t2.processEvent = s2), r2 = true;
      } catch (t3) {
        No.error("Error while initializing PostHog app with config id ".concat(e2.id), t3), n2(false);
      }
      if (r2 && t2.loaded) try {
        i2();
      } catch (i3) {
        No.error("Error while processing buffered events PostHog app with config id ".concat(e2.id), i3), t2.errored = true;
      }
    }
    setupSiteApps() {
      var e2 = this.siteAppLoaders || [];
      for (var t2 of e2) this.apps[t2.id] = { id: t2.id, loaded: false, errored: false, processedBuffer: false };
      for (var i2 of e2) this.setupSiteApp(i2);
    }
    onCapturedEvent(e2) {
      if (0 !== Object.keys(this.apps).length) {
        var t2 = this.globalsForEvent(e2);
        for (var i2 of Object.values(this.apps)) try {
          var r2;
          null === (r2 = i2.processEvent) || void 0 === r2 || r2.call(i2, t2);
        } catch (t3) {
          No.error("Error while processing event ".concat(e2.event, " for site app ").concat(i2.id), t3);
        }
      }
    }
    onRemoteConfig(e2) {
      var t2, i2, r2, n2 = this;
      if (null !== (t2 = this.siteAppLoaders) && void 0 !== t2 && t2.length) return this.isEnabled ? (this.setupSiteApps(), void this.instance.on("eventCaptured", (e3) => this.onCapturedEvent(e3))) : void No.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
      if (null === (i2 = this.stopBuffering) || void 0 === i2 || i2.call(this), null !== (r2 = e2.siteApps) && void 0 !== r2 && r2.length) if (this.isEnabled) {
        var s2 = function(e3, t3) {
          var i3, r3;
          p["__$$ph_site_app_".concat(e3)] = n2.instance, null === (i3 = p.__PosthogExtensions__) || void 0 === i3 || null === (r3 = i3.loadSiteApp) || void 0 === r3 || r3.call(i3, n2.instance, t3, (t4) => {
            if (t4) return No.error("Error while initializing PostHog app with config id ".concat(e3), t4);
          });
        };
        for (var { id: o2, url: a2 } of e2.siteApps) s2(o2, a2);
      } else No.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
    }
  }
  var Ho, jo = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterest", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleweblight", "mediapartners-google", "storebot-google", "bytespider"], Uo = function(e2, t2) {
    if (!e2) return false;
    var i2 = e2.toLowerCase();
    return jo.concat(t2 || []).some((e3) => {
      var t3 = e3.toLowerCase();
      return -1 !== i2.indexOf(t3);
    });
  }, zo = function(e2, t2) {
    if (!e2) return false;
    var i2 = e2.userAgent;
    if (i2 && Uo(i2, t2)) return true;
    try {
      var r2 = null == e2 ? void 0 : e2.userAgentData;
      if (null != r2 && r2.brands && r2.brands.some((e3) => Uo(null == e3 ? void 0 : e3.brand, t2))) return true;
    } catch (e3) {
    }
    return !!e2.webdriver;
  };
  function Wo(e2, t2, i2) {
    return Io({ distinct_id: e2, userPropertiesToSet: t2, userPropertiesToSetOnce: i2 });
  }
  !function(e2) {
    e2.US = "us", e2.EU = "eu", e2.CUSTOM = "custom";
  }(Ho || (Ho = {}));
  var Vo = "i.posthog.com";
  class Go {
    constructor(e2) {
      W(this, "_regionCache", {}), this.instance = e2;
    }
    get apiHost() {
      var e2 = this.instance.config.api_host.trim().replace(/\/$/, "");
      return "https://app.posthog.com" === e2 ? "https://us.i.posthog.com" : e2;
    }
    get uiHost() {
      var e2, t2 = null === (e2 = this.instance.config.ui_host) || void 0 === e2 ? void 0 : e2.replace(/\/$/, "");
      return t2 || (t2 = this.apiHost.replace(".".concat(Vo), ".posthog.com")), "https://app.posthog.com" === t2 ? "https://us.posthog.com" : t2;
    }
    get region() {
      return this._regionCache[this.apiHost] || (/https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? this._regionCache[this.apiHost] = Ho.US : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? this._regionCache[this.apiHost] = Ho.EU : this._regionCache[this.apiHost] = Ho.CUSTOM), this._regionCache[this.apiHost];
    }
    endpointFor(e2) {
      var t2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      if (t2 && (t2 = "/" === t2[0] ? t2 : "/".concat(t2)), "ui" === e2) return this.uiHost + t2;
      if (this.region === Ho.CUSTOM) return this.apiHost + t2;
      var i2 = Vo + t2;
      switch (e2) {
        case "assets":
          return "https://".concat(this.region, "-assets.").concat(i2);
        case "api":
          return "https://".concat(this.region, ".").concat(i2);
      }
    }
  }
  var Jo = { icontains: (e2, i2) => !!t$1 && i2.href.toLowerCase().indexOf(e2.toLowerCase()) > -1, not_icontains: (e2, i2) => !!t$1 && -1 === i2.href.toLowerCase().indexOf(e2.toLowerCase()), regex: (e2, i2) => !!t$1 && uo(i2.href, e2), not_regex: (e2, i2) => !!t$1 && !uo(i2.href, e2), exact: (e2, t2) => t2.href === e2, is_not: (e2, t2) => t2.href !== e2 };
  class Yo {
    constructor(e2) {
      var t2 = this;
      W(this, "getWebExperimentsAndEvaluateDisplayLogic", function() {
        var e3 = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        t2.getWebExperiments((e4) => {
          Yo.logInfo("retrieved web experiments from the server"), t2._flagToExperiments = /* @__PURE__ */ new Map(), e4.forEach((e5) => {
            if (e5.feature_flag_key) {
              var i2;
              if (t2._flagToExperiments) Yo.logInfo("setting flag key ", e5.feature_flag_key, " to web experiment ", e5), null === (i2 = t2._flagToExperiments) || void 0 === i2 || i2.set(e5.feature_flag_key, e5);
              var r2 = t2.instance.getFeatureFlag(e5.feature_flag_key);
              T(r2) && e5.variants[r2] && t2.applyTransforms(e5.name, r2, e5.variants[r2].transforms);
            } else if (e5.variants) for (var n2 in e5.variants) {
              var s2 = e5.variants[n2];
              Yo.matchesTestVariant(s2) && t2.applyTransforms(e5.name, n2, s2.transforms);
            }
          });
        }, e3);
      }), this.instance = e2, this.instance.onFeatureFlags((e3) => {
        this.onFeatureFlags(e3);
      });
    }
    onFeatureFlags(e2) {
      if (this._is_bot()) Yo.logInfo("Refusing to render web experiment since the viewer is a likely bot");
      else if (!this.instance.config.disable_web_experiments) {
        if (O(this._flagToExperiments)) return this._flagToExperiments = /* @__PURE__ */ new Map(), this.loadIfEnabled(), void this.previewWebExperiment();
        Yo.logInfo("applying feature flags", e2), e2.forEach((e3) => {
          var t2;
          if (this._flagToExperiments && null !== (t2 = this._flagToExperiments) && void 0 !== t2 && t2.has(e3)) {
            var i2, r2 = this.instance.getFeatureFlag(e3), n2 = null === (i2 = this._flagToExperiments) || void 0 === i2 ? void 0 : i2.get(e3);
            r2 && null != n2 && n2.variants[r2] && this.applyTransforms(n2.name, r2, n2.variants[r2].transforms);
          }
        });
      }
    }
    previewWebExperiment() {
      var e2 = Yo.getWindowLocation();
      if (null != e2 && e2.search) {
        var t2 = Et(null == e2 ? void 0 : e2.search, "__experiment_id"), i2 = Et(null == e2 ? void 0 : e2.search, "__experiment_variant");
        t2 && i2 && (Yo.logInfo("previewing web experiments ".concat(t2, " && ").concat(i2)), this.getWebExperiments((e3) => {
          this.showPreviewWebExperiment(parseInt(t2), i2, e3);
        }, false, true));
      }
    }
    loadIfEnabled() {
      this.instance.config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic();
    }
    getWebExperiments(e2, t2, i2) {
      if (this.instance.config.disable_web_experiments && !i2) return e2([]);
      var r2 = this.instance.get_property("$web_experiments");
      if (r2 && !t2) return e2(r2);
      this.instance._send_request({ url: this.instance.requestRouter.endpointFor("api", "/api/web_experiments/?token=".concat(this.instance.config.token)), method: "GET", callback: (t3) => {
        if (200 !== t3.statusCode || !t3.json) return e2([]);
        var i3 = t3.json.experiments || [];
        return e2(i3);
      } });
    }
    showPreviewWebExperiment(e2, t2, i2) {
      var r2 = i2.filter((t3) => t3.id === e2);
      r2 && r2.length > 0 && (Yo.logInfo("Previewing web experiment [".concat(r2[0].name, "] with variant [").concat(t2, "]")), this.applyTransforms(r2[0].name, t2, r2[0].variants[t2].transforms));
    }
    static matchesTestVariant(e2) {
      return !O(e2.conditions) && (Yo.matchUrlConditions(e2) && Yo.matchUTMConditions(e2));
    }
    static matchUrlConditions(e2) {
      var t2;
      if (O(e2.conditions) || O(null === (t2 = e2.conditions) || void 0 === t2 ? void 0 : t2.url)) return true;
      var i2, r2, n2, s2 = Yo.getWindowLocation();
      return !!s2 && (null === (i2 = e2.conditions) || void 0 === i2 || !i2.url || Jo[null !== (r2 = null === (n2 = e2.conditions) || void 0 === n2 ? void 0 : n2.urlMatchType) && void 0 !== r2 ? r2 : "icontains"](e2.conditions.url, s2));
    }
    static getWindowLocation() {
      return null == t$1 ? void 0 : t$1.location;
    }
    static matchUTMConditions(e2) {
      var t2;
      if (O(e2.conditions) || O(null === (t2 = e2.conditions) || void 0 === t2 ? void 0 : t2.utm)) return true;
      var i2 = hs.campaignParams();
      if (i2.utm_source) {
        var r2, n2, s2, o2, a2, l2, u2, c2, d2, h2, p2, _2, v2, g3, f2, m2, y2 = null === (r2 = e2.conditions) || void 0 === r2 || null === (n2 = r2.utm) || void 0 === n2 || !n2.utm_campaign || (null === (s2 = e2.conditions) || void 0 === s2 || null === (o2 = s2.utm) || void 0 === o2 ? void 0 : o2.utm_campaign) == i2.utm_campaign, b2 = null === (a2 = e2.conditions) || void 0 === a2 || null === (l2 = a2.utm) || void 0 === l2 || !l2.utm_source || (null === (u2 = e2.conditions) || void 0 === u2 || null === (c2 = u2.utm) || void 0 === c2 ? void 0 : c2.utm_source) == i2.utm_source, w2 = null === (d2 = e2.conditions) || void 0 === d2 || null === (h2 = d2.utm) || void 0 === h2 || !h2.utm_medium || (null === (p2 = e2.conditions) || void 0 === p2 || null === (_2 = p2.utm) || void 0 === _2 ? void 0 : _2.utm_medium) == i2.utm_medium, S2 = null === (v2 = e2.conditions) || void 0 === v2 || null === (g3 = v2.utm) || void 0 === g3 || !g3.utm_term || (null === (f2 = e2.conditions) || void 0 === f2 || null === (m2 = f2.utm) || void 0 === m2 ? void 0 : m2.utm_term) == i2.utm_term;
        return y2 && w2 && S2 && b2;
      }
      return false;
    }
    static logInfo(e2) {
      for (var t2 = arguments.length, i2 = new Array(t2 > 1 ? t2 - 1 : 0), r2 = 1; r2 < t2; r2++) i2[r2 - 1] = arguments[r2];
      N.info("[WebExperiments] ".concat(e2), i2);
    }
    applyTransforms(e2, t2, i2) {
      this._is_bot() ? Yo.logInfo("Refusing to render web experiment since the viewer is a likely bot") : "control" !== t2 ? i2.forEach((i3) => {
        if (i3.selector) {
          var r2;
          Yo.logInfo("applying transform of variant ".concat(t2, " for experiment ").concat(e2, " "), i3);
          var n2 = null === (r2 = document) || void 0 === r2 ? void 0 : r2.querySelectorAll(i3.selector);
          null == n2 || n2.forEach((e3) => {
            var t3 = e3;
            i3.html && (t3.innerHTML = i3.html), i3.css && t3.setAttribute("style", i3.css);
          });
        }
      }) : Yo.logInfo("Control variants leave the page unmodified.");
    }
    _is_bot() {
      return o && this.instance ? zo(o, this.instance.config.custom_blocked_useragents) : void 0;
    }
  }
  var Ko = {}, Xo = () => {
  }, Qo = "posthog", Zo = !ko && -1 === (null == h ? void 0 : h.indexOf("MSIE")) && -1 === (null == h ? void 0 : h.indexOf("Mozilla")), ea = () => {
    var e2;
    return { api_host: "https://us.i.posthog.com", ui_host: null, token: "", autocapture: true, rageclick: true, cross_subdomain_cookie: ne(null == a$1 ? void 0 : a$1.location), persistence: "localStorage+cookie", persistence_name: "", loaded: Xo, save_campaign_params: true, custom_campaign_params: [], custom_blocked_useragents: [], save_referrer: true, capture_pageview: true, capture_pageleave: "if_capture_pageview", debug: l && T(null == l ? void 0 : l.search) && -1 !== l.search.indexOf("__posthog_debug=true") || false, cookie_expiration: 365, upgrade: false, disable_session_recording: false, disable_persistence: false, disable_web_experiments: true, disable_surveys: false, disable_external_dependency_loading: false, enable_recording_console_log: void 0, secure_cookie: "https:" === (null == t$1 || null === (e2 = t$1.location) || void 0 === e2 ? void 0 : e2.protocol), ip: true, opt_out_capturing_by_default: false, opt_out_persistence_by_default: false, opt_out_useragent_filter: false, opt_out_capturing_persistence_type: "localStorage", opt_out_capturing_cookie_prefix: null, opt_in_site_apps: false, property_denylist: [], respect_dnt: false, sanitize_properties: null, request_headers: {}, request_batching: true, properties_string_max_length: 65535, session_recording: {}, mask_all_element_attributes: false, mask_all_text: false, mask_personal_data_properties: false, custom_personal_data_properties: [], advanced_disable_decide: false, advanced_disable_feature_flags: false, advanced_disable_feature_flags_on_first_load: false, advanced_disable_toolbar_metrics: false, feature_flag_request_timeout_ms: 3e3, surveys_request_timeout_ms: 1e4, on_request_error: (e3) => {
      var t2 = "Bad HTTP status: " + e3.statusCode + " " + e3.text;
      N.error(t2);
    }, get_device_id: (e3) => e3, capture_performance: void 0, name: "posthog", bootstrap: {}, disable_compression: false, session_idle_timeout_seconds: 1800, person_profiles: "identified_only", before_send: void 0, request_queue_config: { flush_interval_ms: Fo }, _onCapture: Xo };
  }, ta = (e2) => {
    var t2 = {};
    F(e2.process_person) || (t2.person_profiles = e2.process_person), F(e2.xhr_headers) || (t2.request_headers = e2.xhr_headers), F(e2.cookie_name) || (t2.persistence_name = e2.cookie_name), F(e2.disable_cookie) || (t2.disable_persistence = e2.disable_cookie), F(e2.store_google) || (t2.save_campaign_params = e2.store_google), F(e2.verbose) || (t2.debug = e2.verbose);
    var i2 = K({}, t2, e2);
    return x(e2.property_blacklist) && (F(e2.property_denylist) ? i2.property_denylist = e2.property_blacklist : x(e2.property_denylist) ? i2.property_denylist = [...e2.property_blacklist, ...e2.property_denylist] : N.error("Invalid value for property_denylist config: " + e2.property_denylist)), i2;
  };
  class ia {
    constructor() {
      W(this, "__forceAllowLocalhost", false);
    }
    get _forceAllowLocalhost() {
      return this.__forceAllowLocalhost;
    }
    set _forceAllowLocalhost(e2) {
      N.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = e2;
    }
  }
  class ra {
    get decideEndpointWasHit() {
      var e2, t2;
      return null !== (e2 = null === (t2 = this.featureFlags) || void 0 === t2 ? void 0 : t2.hasLoadedFlags) && void 0 !== e2 && e2;
    }
    constructor() {
      W(this, "webPerformance", new ia()), W(this, "_personProcessingSetOncePropertiesSent", false), W(this, "version", _.LIB_VERSION), W(this, "_internalEventEmitter", new co()), this.config = ea(), this.SentryIntegration = Yr, this.sentryIntegration = (e2) => function(e3, t2) {
        var i2 = Jr(e3, t2);
        return { name: Gr, processEvent: (e4) => i2(e4) };
      }(this, e2), this.__request_queue = [], this.__loaded = false, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = false, this._initialPersonProfilesConfig = null, this._cachedIdentify = null, this.featureFlags = new ws(this), this.toolbar = new en(this), this.scrollManager = new Oo(this), this.pageViewManager = new cn(this), this.surveys = new fo(this), this.experiments = new Yo(this), this.exceptions = new dn(this), this.rateLimiter = new yo(this), this.requestRouter = new Go(this), this.consent = new ti(this), this.people = { set: (e2, t2, i2) => {
        var r2 = T(e2) ? { [e2]: t2 } : e2;
        this.setPersonProperties(r2), null == i2 || i2({});
      }, set_once: (e2, t2, i2) => {
        var r2 = T(e2) ? { [e2]: t2 } : e2;
        this.setPersonProperties(void 0, r2), null == i2 || i2({});
      } }, this.on("eventCaptured", (e2) => N.info('send "'.concat(null == e2 ? void 0 : e2.event, '"'), e2));
    }
    init(e2, t2, i2) {
      if (i2 && i2 !== Qo) {
        var r2, n2 = null !== (r2 = Ko[i2]) && void 0 !== r2 ? r2 : new ra();
        return n2._init(e2, t2, i2), Ko[i2] = n2, Ko[Qo][i2] = n2, n2;
      }
      return this._init(e2, t2, i2);
    }
    _init(i2) {
      var r2, n2, s2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, o2 = arguments.length > 2 ? arguments[2] : void 0;
      if (F(i2) || R(i2)) return N.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
      if (this.__loaded) return N.warn("You have already initialized PostHog! Re-initializing is a no-op"), this;
      this.__loaded = true, this.config = {}, this._triggered_notifs = [], s2.person_profiles && (this._initialPersonProfilesConfig = s2.person_profiles), this.set_config(K({}, ea(), ta(s2), { name: o2, token: i2 })), this.config.on_xhr_error && N.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = s2.disable_compression ? void 0 : e$1.GZipJS, this.persistence = new ks(this.config), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new ks(z(z({}, this.config), {}, { persistence: "sessionStorage" }));
      var a2 = z({}, this.persistence.props), l2 = z({}, this.sessionPersistence.props);
      if (this._requestQueue = new To((e2) => this._send_retriable_request(e2), this.config.request_queue_config), this._retryQueue = new $o(this), this.__request_queue = [], this.config.__preview_experimental_cookieless_mode || (this.sessionManager = new Do(this), this.sessionPropsManager = new Ao(this, this.sessionManager, this.persistence)), new rn(this).startIfEnabledOrStop(), this.siteApps = new Bo(this), null === (r2 = this.siteApps) || void 0 === r2 || r2.init(), this.config.__preview_experimental_cookieless_mode || (this.sessionRecording = new zr(this), this.sessionRecording.startIfEnabledOrStop()), this.config.disable_scroll_properties || this.scrollManager.startMeasuringScrollPosition(), this.autocapture = new $t(this), this.autocapture.startIfEnabled(), this.surveys.loadIfEnabled(), this.heatmaps = new un(this), this.heatmaps.startIfEnabled(), this.webVitalsAutocapture = new on(this), this.exceptionObserver = new ai(this), this.exceptionObserver.startIfEnabled(), this.deadClicksAutocapture = new si(this, ni), this.deadClicksAutocapture.startIfEnabled(), _.DEBUG = _.DEBUG || this.config.debug, _.DEBUG && N.info("Starting in debug mode", { this: this, config: s2, thisC: z({}, this.config), p: a2, s: l2 }), this._sync_opt_out_with_persistence(), void 0 !== (null === (n2 = s2.bootstrap) || void 0 === n2 ? void 0 : n2.distinctID)) {
        var u2, c2, d2 = this.config.get_device_id(Nt()), h2 = null !== (u2 = s2.bootstrap) && void 0 !== u2 && u2.isIdentifiedID ? d2 : s2.bootstrap.distinctID;
        this.persistence.set_property(Le, null !== (c2 = s2.bootstrap) && void 0 !== c2 && c2.isIdentifiedID ? "identified" : "anonymous"), this.register({ distinct_id: s2.bootstrap.distinctID, $device_id: h2 });
      }
      if (this._hasBootstrappedFeatureFlags()) {
        var p2, v2, g3 = Object.keys((null === (p2 = s2.bootstrap) || void 0 === p2 ? void 0 : p2.featureFlags) || {}).filter((e2) => {
          var t2, i3;
          return !(null === (t2 = s2.bootstrap) || void 0 === t2 || null === (i3 = t2.featureFlags) || void 0 === i3 || !i3[e2]);
        }).reduce((e2, t2) => {
          var i3, r3;
          return e2[t2] = (null === (i3 = s2.bootstrap) || void 0 === i3 || null === (r3 = i3.featureFlags) || void 0 === r3 ? void 0 : r3[t2]) || false, e2;
        }, {}), f2 = Object.keys((null === (v2 = s2.bootstrap) || void 0 === v2 ? void 0 : v2.featureFlagPayloads) || {}).filter((e2) => g3[e2]).reduce((e2, t2) => {
          var i3, r3, n3, o3;
          null !== (i3 = s2.bootstrap) && void 0 !== i3 && null !== (r3 = i3.featureFlagPayloads) && void 0 !== r3 && r3[t2] && (e2[t2] = null === (n3 = s2.bootstrap) || void 0 === n3 || null === (o3 = n3.featureFlagPayloads) || void 0 === o3 ? void 0 : o3[t2]);
          return e2;
        }, {});
        this.featureFlags.receivedFeatureFlags({ featureFlags: g3, featureFlagPayloads: f2 });
      }
      if (this.config.__preview_experimental_cookieless_mode) this.register_once({ distinct_id: ze, $device_id: null }, "");
      else if (!this.get_distinct_id()) {
        var m2 = this.config.get_device_id(Nt());
        this.register_once({ distinct_id: m2, $device_id: m2 }, ""), this.persistence.set_property(Le, "anonymous");
      }
      return oe(t$1, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), { passive: false }), this.toolbar.maybeLoadToolbar(), s2.segment ? Vr(this, () => this._loaded()) : this._loaded(), I(this.config._onCapture) && this.config._onCapture !== Xo && (N.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (e2) => this.config._onCapture(e2.event, e2))), this;
    }
    _onRemoteConfig(t2) {
      var i2, r2, n2, s2, o2, l2, u2, c2;
      if (!a$1 || !a$1.body) return N.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout(() => {
        this._onRemoteConfig(t2);
      }, 500);
      this.compression = void 0, t2.supportedCompression && !this.config.disable_compression && (this.compression = m(t2.supportedCompression, e$1.GZipJS) ? e$1.GZipJS : m(t2.supportedCompression, e$1.Base64) ? e$1.Base64 : void 0), null !== (i2 = t2.analytics) && void 0 !== i2 && i2.endpoint && (this.analyticsDefaultEndpoint = t2.analytics.endpoint), this.set_config({ person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : "identified_only" }), null === (r2 = this.siteApps) || void 0 === r2 || r2.onRemoteConfig(t2), null === (n2 = this.sessionRecording) || void 0 === n2 || n2.onRemoteConfig(t2), null === (s2 = this.autocapture) || void 0 === s2 || s2.onRemoteConfig(t2), null === (o2 = this.heatmaps) || void 0 === o2 || o2.onRemoteConfig(t2), this.surveys.onRemoteConfig(t2), null === (l2 = this.webVitalsAutocapture) || void 0 === l2 || l2.onRemoteConfig(t2), null === (u2 = this.exceptionObserver) || void 0 === u2 || u2.onRemoteConfig(t2), null === (c2 = this.deadClicksAutocapture) || void 0 === c2 || c2.onRemoteConfig(t2);
    }
    _loaded() {
      try {
        this.config.loaded(this);
      } catch (e2) {
        N.critical("`loaded` function failed", e2);
      }
      this._start_queue_if_opted_in(), this.config.capture_pageview && setTimeout(() => {
        this.consent.isOptedIn() && this._captureInitialPageview();
      }, 1), new wo(this).load(), this.featureFlags.decide();
    }
    _start_queue_if_opted_in() {
      var e2;
      this.has_opted_out_capturing() || this.config.request_batching && (null === (e2 = this._requestQueue) || void 0 === e2 || e2.enable());
    }
    _dom_loaded() {
      this.has_opted_out_capturing() || J(this.__request_queue, (e2) => this._send_retriable_request(e2)), this.__request_queue = [], this._start_queue_if_opted_in();
    }
    _handle_unload() {
      var e2, t2;
      this.config.request_batching ? (this._shouldCapturePageleave() && this.capture("$pageleave"), null === (e2 = this._requestQueue) || void 0 === e2 || e2.unload(), null === (t2 = this._retryQueue) || void 0 === t2 || t2.unload()) : this._shouldCapturePageleave() && this.capture("$pageleave", null, { transport: "sendBeacon" });
    }
    _send_request(e2) {
      this.__loaded && (Zo ? this.__request_queue.push(e2) : this.rateLimiter.isServerRateLimited(e2.batchKey) || (e2.transport = e2.transport || this.config.api_transport, e2.url = xo(e2.url, { ip: this.config.ip ? 1 : 0 }), e2.headers = z({}, this.config.request_headers), e2.compression = "best-available" === e2.compression ? this.compression : e2.compression, e2.fetchOptions = e2.fetchOptions || this.config.fetch_options, ((e3) => {
        var t2, i2, r2, n2 = z({}, e3);
        n2.timeout = n2.timeout || 6e4, n2.url = xo(n2.url, { _: (/* @__PURE__ */ new Date()).getTime().toString(), ver: _.LIB_VERSION, compression: n2.compression });
        var s2 = null !== (t2 = n2.transport) && void 0 !== t2 ? t2 : "fetch", o2 = null !== (i2 = null === (r2 = se(Po, (e4) => e4.transport === s2)) || void 0 === r2 ? void 0 : r2.method) && void 0 !== i2 ? i2 : Po[0].method;
        if (!o2) throw new Error("No available transport method");
        o2(n2);
      })(z(z({}, e2), {}, { callback: (t2) => {
        var i2, r2, n2;
        (this.rateLimiter.checkForLimiting(t2), t2.statusCode >= 400) && (null === (r2 = (n2 = this.config).on_request_error) || void 0 === r2 || r2.call(n2, t2));
        null === (i2 = e2.callback) || void 0 === i2 || i2.call(e2, t2);
      } }))));
    }
    _send_retriable_request(e2) {
      this._retryQueue ? this._retryQueue.retriableRequest(e2) : this._send_request(e2);
    }
    _execute_array(e2) {
      var t2, i2 = [], r2 = [], n2 = [];
      J(e2, (e3) => {
        e3 && (t2 = e3[0], x(t2) ? n2.push(e3) : I(e3) ? e3.call(this) : x(e3) && "alias" === t2 ? i2.push(e3) : x(e3) && -1 !== t2.indexOf("capture") && I(this[t2]) ? n2.push(e3) : r2.push(e3));
      });
      var s2 = function(e3, t3) {
        J(e3, function(e4) {
          if (x(e4[0])) {
            var i3 = t3;
            Y(e4, function(e5) {
              i3 = i3[e5[0]].apply(i3, e5.slice(1));
            });
          } else this[e4[0]].apply(this, e4.slice(1));
        }, t3);
      };
      s2(i2, this), s2(r2, this), s2(n2, this);
    }
    _hasBootstrappedFeatureFlags() {
      var e2, t2;
      return (null === (e2 = this.config.bootstrap) || void 0 === e2 ? void 0 : e2.featureFlags) && Object.keys(null === (t2 = this.config.bootstrap) || void 0 === t2 ? void 0 : t2.featureFlags).length > 0 || false;
    }
    push(e2) {
      this._execute_array([e2]);
    }
    capture(e2, t2, i2) {
      var r2;
      if (this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue) {
        if (!this.consent.isOptedOut()) if (!F(e2) && T(e2)) {
          if (this.config.opt_out_useragent_filter || !this._is_bot()) {
            var n2 = null != i2 && i2.skip_client_rate_limiting ? void 0 : this.rateLimiter.clientRateLimitContext();
            if (null == n2 || !n2.isRateLimited) {
              null != t2 && t2.$current_url && !T(null == t2 ? void 0 : t2.$current_url) && (N.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == t2 || delete t2.$current_url), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && this.sessionPersistence.update_campaign_params(), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
              var s2 = /* @__PURE__ */ new Date(), o2 = (null == i2 ? void 0 : i2.timestamp) || s2, a2 = Nt(), l2 = { uuid: a2, event: e2, properties: this._calculate_event_properties(e2, t2 || {}, o2, a2) };
              n2 && (l2.properties.$lib_rate_limit_remaining_tokens = n2.remainingTokens), (null == i2 ? void 0 : i2.$set) && (l2.$set = null == i2 ? void 0 : i2.$set);
              var u2 = this._calculate_set_once_properties(null == i2 ? void 0 : i2.$set_once);
              u2 && (l2.$set_once = u2), (l2 = ie(l2, null != i2 && i2._noTruncate ? null : this.config.properties_string_max_length)).timestamp = o2, F(null == i2 ? void 0 : i2.timestamp) || (l2.properties.$event_time_override_provided = true, l2.properties.$event_time_override_system_time = s2);
              var c2 = z(z({}, l2.properties.$set), l2.$set);
              if (P(c2) || this.setPersonPropertiesForFlags(c2), !O(this.config.before_send)) {
                var d2 = this._runBeforeSend(l2);
                if (!d2) return;
                l2 = d2;
              }
              this._internalEventEmitter.emit("eventCaptured", l2);
              var h2 = { method: "POST", url: null !== (r2 = null == i2 ? void 0 : i2._url) && void 0 !== r2 ? r2 : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint), data: l2, compression: "best-available", batchKey: null == i2 ? void 0 : i2._batchKey };
              return !this.config.request_batching || i2 && (null == i2 || !i2._batchKey) || null != i2 && i2.send_instantly ? this._send_retriable_request(h2) : this._requestQueue.enqueue(h2), l2;
            }
            N.critical("This capture call is ignored due to client rate limiting.");
          }
        } else N.error("No event name provided to posthog.capture");
      } else N.uninitializedWarning("posthog.capture");
    }
    _addCaptureHook(e2) {
      return this.on("eventCaptured", (t2) => e2(t2.event, t2));
    }
    _calculate_event_properties(e2, t2, i2, r2) {
      if (i2 = i2 || /* @__PURE__ */ new Date(), !this.persistence || !this.sessionPersistence) return t2;
      var n2 = this.persistence.remove_event_timer(e2), s2 = z({}, t2);
      if (s2.token = this.config.token, this.config.__preview_experimental_cookieless_mode && (s2.$cookieless_mode = true), "$snapshot" === e2) {
        var o2 = z(z({}, this.persistence.properties()), this.sessionPersistence.properties());
        return s2.distinct_id = o2.distinct_id, (!T(s2.distinct_id) && !M(s2.distinct_id) || R(s2.distinct_id)) && N.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), s2;
      }
      var l2, u2 = hs.properties({ maskPersonalDataProperties: this.config.mask_personal_data_properties, customPersonalDataProperties: this.config.custom_personal_data_properties });
      if (this.sessionManager) {
        var { sessionId: c2, windowId: d2 } = this.sessionManager.checkAndGetSessionAndWindowId();
        s2.$session_id = c2, s2.$window_id = d2;
      }
      this.sessionPropsManager && K(s2, this.sessionPropsManager.getSessionProps());
      try {
        var p2, _2;
        this.sessionRecording && (s2.$recording_status = this.sessionRecording.status, s2.$sdk_debug_replay_internal_buffer_length = this.sessionRecording.buffer.data.length, s2.$sdk_debug_replay_internal_buffer_size = this.sessionRecording.buffer.size), s2.$sdk_debug_retry_queue_size = null === (p2 = this._retryQueue) || void 0 === p2 || null === (_2 = p2.queue) || void 0 === _2 ? void 0 : _2.length;
      } catch (e3) {
        s2.$sdk_debug_error_capturing_properties = String(e3);
      }
      if (this.requestRouter.region === Ho.CUSTOM && (s2.$lib_custom_api_host = this.config.api_host), l2 = "$pageview" === e2 ? this.pageViewManager.doPageView(i2, r2) : "$pageleave" === e2 ? this.pageViewManager.doPageLeave(i2) : this.pageViewManager.doEvent(), s2 = K(s2, l2), "$pageview" === e2 && a$1 && (s2.title = a$1.title), !F(n2)) {
        var v2 = i2.getTime() - n2;
        s2.$duration = parseFloat((v2 / 1e3).toFixed(3));
      }
      h && this.config.opt_out_useragent_filter && (s2.$browser_type = this._is_bot() ? "bot" : "browser"), (s2 = K({}, u2, this.persistence.properties(), this.sessionPersistence.properties(), s2)).$is_identified = this._isIdentified(), x(this.config.property_denylist) ? Y(this.config.property_denylist, function(e3) {
        delete s2[e3];
      }) : N.error("Invalid value for property_denylist config: " + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
      var g3 = this.config.sanitize_properties;
      g3 && (N.error("sanitize_properties is deprecated. Use before_send instead"), s2 = g3(s2, e2));
      var f2 = this._hasPersonProcessing();
      return s2.$process_person_profile = f2, f2 && this._requirePersonProcessing("_calculate_event_properties"), s2;
    }
    _calculate_set_once_properties(e2) {
      var t2;
      if (!this.persistence || !this._hasPersonProcessing()) return e2;
      if (this._personProcessingSetOncePropertiesSent) return e2;
      var i2 = this.persistence.get_initial_props(), r2 = null === (t2 = this.sessionPropsManager) || void 0 === t2 ? void 0 : t2.getSetOnceProps(), n2 = K({}, i2, r2 || {}, e2 || {}), s2 = this.config.sanitize_properties;
      return s2 && (N.error("sanitize_properties is deprecated. Use before_send instead"), n2 = s2(n2, "$set_once")), this._personProcessingSetOncePropertiesSent = true, P(n2) ? void 0 : n2;
    }
    register(e2, t2) {
      var i2;
      null === (i2 = this.persistence) || void 0 === i2 || i2.register(e2, t2);
    }
    register_once(e2, t2, i2) {
      var r2;
      null === (r2 = this.persistence) || void 0 === r2 || r2.register_once(e2, t2, i2);
    }
    register_for_session(e2) {
      var t2;
      null === (t2 = this.sessionPersistence) || void 0 === t2 || t2.register(e2);
    }
    unregister(e2) {
      var t2;
      null === (t2 = this.persistence) || void 0 === t2 || t2.unregister(e2);
    }
    unregister_for_session(e2) {
      var t2;
      null === (t2 = this.sessionPersistence) || void 0 === t2 || t2.unregister(e2);
    }
    _register_single(e2, t2) {
      this.register({ [e2]: t2 });
    }
    getFeatureFlag(e2, t2) {
      return this.featureFlags.getFeatureFlag(e2, t2);
    }
    getFeatureFlagPayload(e2) {
      var t2 = this.featureFlags.getFeatureFlagPayload(e2);
      try {
        return JSON.parse(t2);
      } catch (e3) {
        return t2;
      }
    }
    isFeatureEnabled(e2, t2) {
      return this.featureFlags.isFeatureEnabled(e2, t2);
    }
    reloadFeatureFlags() {
      this.featureFlags.reloadFeatureFlags();
    }
    updateEarlyAccessFeatureEnrollment(e2, t2) {
      this.featureFlags.updateEarlyAccessFeatureEnrollment(e2, t2);
    }
    getEarlyAccessFeatures(e2) {
      var t2 = arguments.length > 1 && void 0 !== arguments[1] && arguments[1], i2 = arguments.length > 2 ? arguments[2] : void 0;
      return this.featureFlags.getEarlyAccessFeatures(e2, t2, i2);
    }
    on(e2, t2) {
      return this._internalEventEmitter.on(e2, t2);
    }
    onFeatureFlags(e2) {
      return this.featureFlags.onFeatureFlags(e2);
    }
    onSurveysLoaded(e2) {
      return this.surveys.onSurveysLoaded(e2);
    }
    onSessionId(e2) {
      var t2, i2;
      return null !== (t2 = null === (i2 = this.sessionManager) || void 0 === i2 ? void 0 : i2.onSessionId(e2)) && void 0 !== t2 ? t2 : () => {
      };
    }
    getSurveys(e2) {
      var t2 = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      this.surveys.getSurveys(e2, t2);
    }
    getActiveMatchingSurveys(e2) {
      var t2 = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      this.surveys.getActiveMatchingSurveys(e2, t2);
    }
    renderSurvey(e2, t2) {
      this.surveys.renderSurvey(e2, t2);
    }
    canRenderSurvey(e2) {
      this.surveys.canRenderSurvey(e2);
    }
    identify(e2, t2, i2) {
      if (!this.__loaded || !this.persistence) return N.uninitializedWarning("posthog.identify");
      if (M(e2) && (e2 = e2.toString(), N.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), e2) {
        if (["distinct_id", "distinctid"].includes(e2.toLowerCase())) N.critical('The string "'.concat(e2, '" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.'));
        else if (this._requirePersonProcessing("posthog.identify")) {
          var r2 = this.get_distinct_id();
          if (this.register({ $user_id: e2 }), !this.get_property("$device_id")) {
            var n2 = r2;
            this.register_once({ $had_persisted_distinct_id: true, $device_id: n2 }, "");
          }
          e2 !== r2 && e2 !== this.get_property(le) && (this.unregister(le), this.register({ distinct_id: e2 }));
          var s2 = "anonymous" === (this.persistence.get_property(Le) || "anonymous");
          e2 !== r2 && s2 ? (this.persistence.set_property(Le, "identified"), this.setPersonPropertiesForFlags(z(z({}, i2 || {}), t2 || {}), false), this.capture("$identify", { distinct_id: e2, $anon_distinct_id: r2 }, { $set: t2 || {}, $set_once: i2 || {} }), this.featureFlags.setAnonymousDistinctId(r2), this._cachedIdentify = Wo(e2, t2, i2)) : (t2 || i2) && (this._cachedIdentify !== Wo(e2, t2, i2) ? (this.setPersonProperties(t2, i2), this._cachedIdentify = Wo(e2, t2, i2)) : N.info("A duplicate posthog.identify call was made with the same properties. It has been ignored.")), e2 !== r2 && (this.reloadFeatureFlags(), this.unregister(Ae));
        }
      } else N.error("Unique user id has not been set in posthog.identify");
    }
    setPersonProperties(e2, t2) {
      (e2 || t2) && this._requirePersonProcessing("posthog.setPersonProperties") && (this.setPersonPropertiesForFlags(z(z({}, t2 || {}), e2 || {})), this.capture("$set", { $set: e2 || {}, $set_once: t2 || {} }));
    }
    group(e2, t2, i2) {
      if (e2 && t2) {
        if (this._requirePersonProcessing("posthog.group")) {
          var r2 = this.getGroups();
          r2[e2] !== t2 && this.resetGroupPropertiesForFlags(e2), this.register({ $groups: z(z({}, r2), {}, { [e2]: t2 }) }), i2 && (this.capture("$groupidentify", { $group_type: e2, $group_key: t2, $group_set: i2 }), this.setGroupPropertiesForFlags({ [e2]: i2 })), r2[e2] === t2 || i2 || this.reloadFeatureFlags();
        }
      } else N.error("posthog.group requires a group type and group key");
    }
    resetGroups() {
      this.register({ $groups: {} }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags();
    }
    setPersonPropertiesForFlags(e2) {
      var t2 = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      this.featureFlags.setPersonPropertiesForFlags(e2, t2);
    }
    resetPersonPropertiesForFlags() {
      this.featureFlags.resetPersonPropertiesForFlags();
    }
    setGroupPropertiesForFlags(e2) {
      var t2 = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && this.featureFlags.setGroupPropertiesForFlags(e2, t2);
    }
    resetGroupPropertiesForFlags(e2) {
      this.featureFlags.resetGroupPropertiesForFlags(e2);
    }
    reset(e2) {
      var t2, i2, r2, n2;
      if (N.info("reset"), !this.__loaded) return N.uninitializedWarning("posthog.reset");
      var s2 = this.get_property("$device_id");
      if (this.consent.reset(), null === (t2 = this.persistence) || void 0 === t2 || t2.clear(), null === (i2 = this.sessionPersistence) || void 0 === i2 || i2.clear(), this.surveys.reset(), null === (r2 = this.persistence) || void 0 === r2 || r2.set_property(Le, "anonymous"), null === (n2 = this.sessionManager) || void 0 === n2 || n2.resetSessionId(), this._cachedIdentify = null, this.config.__preview_experimental_cookieless_mode) this.register_once({ distinct_id: ze, $device_id: null }, "");
      else {
        var o2 = this.config.get_device_id(Nt());
        this.register_once({ distinct_id: o2, $device_id: e2 ? o2 : s2 }, "");
      }
      this.register({ $last_posthog_reset: (/* @__PURE__ */ new Date()).toISOString() }, 1);
    }
    get_distinct_id() {
      return this.get_property("distinct_id");
    }
    getGroups() {
      return this.get_property("$groups") || {};
    }
    get_session_id() {
      var e2, t2;
      return null !== (e2 = null === (t2 = this.sessionManager) || void 0 === t2 ? void 0 : t2.checkAndGetSessionAndWindowId(true).sessionId) && void 0 !== e2 ? e2 : "";
    }
    get_session_replay_url(e2) {
      if (!this.sessionManager) return "";
      var { sessionId: t2, sessionStartTimestamp: i2 } = this.sessionManager.checkAndGetSessionAndWindowId(true), r2 = this.requestRouter.endpointFor("ui", "/project/".concat(this.config.token, "/replay/").concat(t2));
      if (null != e2 && e2.withTimestamp && i2) {
        var n2, s2 = null !== (n2 = e2.timestampLookBack) && void 0 !== n2 ? n2 : 10;
        if (!i2) return r2;
        var o2 = Math.max(Math.floor(((/* @__PURE__ */ new Date()).getTime() - i2) / 1e3) - s2, 0);
        r2 += "?t=".concat(o2);
      }
      return r2;
    }
    alias(e2, t2) {
      return e2 === this.get_property(ae) ? (N.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (F(t2) && (t2 = this.get_distinct_id()), e2 !== t2 ? (this._register_single(le, e2), this.capture("$create_alias", { alias: e2, distinct_id: t2 })) : (N.warn("alias matches current distinct_id - skipping api call."), this.identify(e2), -1)) : void 0;
    }
    set_config(e2) {
      var t2, i2, r2, n2, s2 = z({}, this.config);
      C(e2) && (K(this.config, ta(e2)), null === (t2 = this.persistence) || void 0 === t2 || t2.update_config(this.config, s2), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new ks(z(z({}, this.config), {}, { persistence: "sessionStorage" })), Jt.is_supported() && "true" === Jt.get("ph_debug") && (this.config.debug = true), this.config.debug && (_.DEBUG = true, N.info("set_config", JSON.stringify({ config: e2, oldConfig: s2, newConfig: z({}, this.config) }, null, 2))), null === (i2 = this.sessionRecording) || void 0 === i2 || i2.startIfEnabledOrStop(), null === (r2 = this.autocapture) || void 0 === r2 || r2.startIfEnabled(), null === (n2 = this.heatmaps) || void 0 === n2 || n2.startIfEnabled(), this.surveys.loadIfEnabled(), this._sync_opt_out_with_persistence());
    }
    startSessionRecording(e2) {
      var t2 = true === e2, i2 = { sampling: t2 || !(null == e2 || !e2.sampling), linked_flag: t2 || !(null == e2 || !e2.linked_flag), url_trigger: t2 || !(null == e2 || !e2.url_trigger), event_trigger: t2 || !(null == e2 || !e2.event_trigger) };
      if (Object.values(i2).some(Boolean)) {
        var r2, n2, s2, o2, a2;
        if (null === (r2 = this.sessionManager) || void 0 === r2 || r2.checkAndGetSessionAndWindowId(), i2.sampling) null === (n2 = this.sessionRecording) || void 0 === n2 || n2.overrideSampling();
        if (i2.linked_flag) null === (s2 = this.sessionRecording) || void 0 === s2 || s2.overrideLinkedFlag();
        if (i2.url_trigger) null === (o2 = this.sessionRecording) || void 0 === o2 || o2.overrideTrigger("url");
        if (i2.event_trigger) null === (a2 = this.sessionRecording) || void 0 === a2 || a2.overrideTrigger("event");
      }
      this.set_config({ disable_session_recording: false });
    }
    stopSessionRecording() {
      this.set_config({ disable_session_recording: true });
    }
    sessionRecordingStarted() {
      var e2;
      return !(null === (e2 = this.sessionRecording) || void 0 === e2 || !e2.started);
    }
    captureException(e2, t2) {
      var i2 = new Error("PostHog syntheticException");
      this.exceptions.sendExceptionEvent(z(z({}, Mi(((e3) => e3 instanceof Error)(e2) ? { error: e2, event: e2.message } : { event: e2 }, { syntheticException: i2 })), t2));
    }
    loadToolbar(e2) {
      return this.toolbar.loadToolbar(e2);
    }
    get_property(e2) {
      var t2;
      return null === (t2 = this.persistence) || void 0 === t2 ? void 0 : t2.props[e2];
    }
    getSessionProperty(e2) {
      var t2;
      return null === (t2 = this.sessionPersistence) || void 0 === t2 ? void 0 : t2.props[e2];
    }
    toString() {
      var e2, t2 = null !== (e2 = this.config.name) && void 0 !== e2 ? e2 : Qo;
      return t2 !== Qo && (t2 = Qo + "." + t2), t2;
    }
    _isIdentified() {
      var e2, t2;
      return "identified" === (null === (e2 = this.persistence) || void 0 === e2 ? void 0 : e2.get_property(Le)) || "identified" === (null === (t2 = this.sessionPersistence) || void 0 === t2 ? void 0 : t2.get_property(Le));
    }
    _hasPersonProcessing() {
      var e2, t2, i2, r2;
      return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && P(this.getGroups()) && (null === (e2 = this.persistence) || void 0 === e2 || null === (t2 = e2.props) || void 0 === t2 || !t2[le]) && (null === (i2 = this.persistence) || void 0 === i2 || null === (r2 = i2.props) || void 0 === r2 || !r2[je]));
    }
    _shouldCapturePageleave() {
      return true === this.config.capture_pageleave || "if_capture_pageview" === this.config.capture_pageleave && this.config.capture_pageview;
    }
    createPersonProfile() {
      this._hasPersonProcessing() || this._requirePersonProcessing("posthog.createPersonProfile") && this.setPersonProperties({}, {});
    }
    _requirePersonProcessing(e2) {
      return "never" === this.config.person_profiles ? (N.error(e2 + ' was called, but process_person is set to "never". This call will be ignored.'), false) : (this._register_single(je, true), true);
    }
    _sync_opt_out_with_persistence() {
      var e2, t2, i2, r2, n2 = this.consent.isOptedOut(), s2 = this.config.opt_out_persistence_by_default, o2 = this.config.disable_persistence || n2 && !!s2;
      (null === (e2 = this.persistence) || void 0 === e2 ? void 0 : e2.disabled) !== o2 && (null === (i2 = this.persistence) || void 0 === i2 || i2.set_disabled(o2));
      (null === (t2 = this.sessionPersistence) || void 0 === t2 ? void 0 : t2.disabled) !== o2 && (null === (r2 = this.sessionPersistence) || void 0 === r2 || r2.set_disabled(o2));
    }
    opt_in_capturing(e2) {
      var t2;
      (this.consent.optInOut(true), this._sync_opt_out_with_persistence(), F(null == e2 ? void 0 : e2.captureEventName) || null != e2 && e2.captureEventName) && this.capture(null !== (t2 = null == e2 ? void 0 : e2.captureEventName) && void 0 !== t2 ? t2 : "$opt_in", null == e2 ? void 0 : e2.captureProperties, { send_instantly: true });
      this.config.capture_pageview && this._captureInitialPageview();
    }
    opt_out_capturing() {
      this.consent.optInOut(false), this._sync_opt_out_with_persistence();
    }
    has_opted_in_capturing() {
      return this.consent.isOptedIn();
    }
    has_opted_out_capturing() {
      return this.consent.isOptedOut();
    }
    clear_opt_in_out_capturing() {
      this.consent.reset(), this._sync_opt_out_with_persistence();
    }
    _is_bot() {
      return o ? zo(o, this.config.custom_blocked_useragents) : void 0;
    }
    _captureInitialPageview() {
      a$1 && !this._initialPageviewCaptured && (this._initialPageviewCaptured = true, this.capture("$pageview", { title: a$1.title }, { send_instantly: true }));
    }
    debug(e2) {
      false === e2 ? (null == t$1 || t$1.console.log("You've disabled debug mode."), localStorage && localStorage.removeItem("ph_debug"), this.set_config({ debug: false })) : (null == t$1 || t$1.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), localStorage && localStorage.setItem("ph_debug", "true"), this.set_config({ debug: true }));
    }
    _runBeforeSend(e2) {
      if (O(this.config.before_send)) return e2;
      var t2 = x(this.config.before_send) ? this.config.before_send : [this.config.before_send], i2 = e2;
      for (var r2 of t2) {
        if (i2 = r2(i2), O(i2)) {
          var n2 = "Event '".concat(e2.event, "' was rejected in beforeSend function");
          return D(e2.event) ? N.warn("".concat(n2, ". This can cause unexpected behavior.")) : N.info(n2), null;
        }
        i2.properties && !P(i2.properties) || N.warn("Event '".concat(e2.event, "' has no properties after beforeSend function, this is likely an error."));
      }
      return i2;
    }
    getPageViewId() {
      var e2;
      return null === (e2 = this.pageViewManager._currentPageview) || void 0 === e2 ? void 0 : e2.pageViewId;
    }
    captureTraceFeedback(e2, t2) {
      this.capture("$ai_feedback", { $ai_trace_id: String(e2), $ai_feedback_text: t2 });
    }
    captureTraceMetric(e2, t2, i2) {
      this.capture("$ai_metric", { $ai_trace_id: String(e2), $ai_metric_name: t2, $ai_metric_value: String(i2) });
    }
  }
  !function(e2, t2) {
    for (var i2 = 0; i2 < t2.length; i2++) e2.prototype[t2[i2]] = ee(e2.prototype[t2[i2]]);
  }(ra, ["identify"]);
  var na, sa = (na = Ko[Qo] = new ra(), function() {
    function e2() {
      e2.done || (e2.done = true, Zo = false, Y(Ko, function(e3) {
        e3._dom_loaded();
      }));
    }
    null != a$1 && a$1.addEventListener ? "complete" === a$1.readyState ? e2() : oe(a$1, "DOMContentLoaded", e2, { capture: false }) : t$1 && N.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized");
  }(), na);
  function captureEvent$1(event, properties) {
    setTimeout(() => {
      sa.capture(event, properties);
    }, 100);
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
      captureEvent$1("dragon_run_finished", {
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
      const j2 = Math.floor(rng.next() * (i2 + 1));
      [shuffled[i2], shuffled[j2]] = [shuffled[j2], shuffled[i2]];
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
      for (let j2 = i2 + 1; j2 < currentTiles.length; j2++) {
        const tile2 = currentTiles[j2];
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
      captureEvent$1("phoenix_run_finished", {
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
    for (let z2 = 1; z2 <= highestLevel; z2++) {
      const direction = Math.sign(bias);
      const zTiles = tileDb.filterBy({ z: z2, deleted: false }).toSorted((a2, b2) => direction * (b2[axis] - a2[axis]));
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
      for (let j2 = i2 + 1; j2 < tiles2.length; j2++) {
        const tile1 = tiles2[i2];
        const tile2 = tiles2[j2];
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
      } else {
        if (!resolveJumpingTiles({ tiles: tiles2, tileDb })) {
          for (const tile2 of tiles2) {
            animate({ id: tile2.id, name: "shake" });
          }
          play("shake");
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
  function fullyOverlaps(tileDb, position, z2) {
    const find = getFinder(tileDb, position);
    const left = find(-1, 0, z2);
    const right = find(1, 0, z2);
    const top = find(0, -1, z2);
    const bottom = find(0, 1, z2);
    const topLeft = find(-1, -1, z2);
    const topRight = find(1, -1, z2);
    const bottomLeft = find(-1, 1, z2);
    const bottomRight = find(1, 1, z2);
    const center = find(0, 0, z2);
    return !!(center || left && right || top && bottom || topLeft && bottomRight || topRight && bottomLeft || topLeft && topRight && bottomLeft || topLeft && topRight && bottomRight || topLeft && bottomLeft && bottomRight || topRight && bottomLeft && bottomRight || topLeft && topRight && bottomLeft && bottomRight);
  }
  function overlaps(tileDb, position, z2) {
    const find = getFinder(tileDb, position);
    const area = [-1, 0, 1];
    for (const x2 of area) {
      for (const y2 of area) {
        const tile = find(x2, y2, z2);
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
    return (x2 = 0, y2 = 0, z2 = 0) => {
      const tile = tileDb.filterBy({
        coord: coord({
          x: position.x + x2,
          y: position.y + y2,
          z: position.z + z2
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
    return a$2(color2, getColors(cardId, tileDb));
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
  function mapGet(map, x2, y2, z2) {
    var _a, _b, _c, _d;
    if (x2 < 0 || y2 < 0 || z2 < 0) return null;
    return (_d = (_c = (_b = (_a = map[z2]) == null ? void 0 : _a[y2]) == null ? void 0 : _b[x2]) == null ? void 0 : _c.toString()) != null ? _d : null;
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
  const CARDS_BY_ID = c$2(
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
    const g3 = Number.parseInt(colorName.slice(3, 5), 16);
    const b2 = Number.parseInt(colorName.slice(5, 7), 16);
    return `rgba(${r2}, ${g3}, ${b2}, ${alpha2})`;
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
  function createGlobalState() {
    return createPersistantMutable({
      namespace: NAMESPACE,
      init: () => ({
        soundVolume: 1,
        musicVolume: 1,
        difficulty: "easy",
        locale: resolveLocale(navigator.language)
      })
    });
  }
  function captureEvent(_event, _properties) {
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
      (a2, b2) => getMaterialPoints(b2.material) - getMaterialPoints(a2.material)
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
    for (let z2 = 0; z2 < map.length; z2++) {
      const level = map[z2];
      if (!level) continue;
      for (let y2 = 0; y2 < level.length; y2++) {
        const row = level[y2];
        if (!row) continue;
        for (let x2 = 0; x2 < row.length; x2++) {
          const id = mapGet(map, x2, y2, z2);
          const prev = mapGet(map, x2 - 1, y2, z2);
          const above = mapGet(map, x2, y2 - 1, z2);
          const sameAsPrev = prev ? prev === id : false;
          const sameAsAbove = above ? above === id : false;
          if (id !== null && !sameAsPrev && !sameAsAbove) {
            positions.push({ id, x: x2, y: y2, z: z2 });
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
      (point.initial + level * point.lin + level ** point.exp) * var2 * 1.5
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
          (card, j2) => Array.from({ length: ITEM_POOL_SIZE }, (_2, k2) => ({
            id: `${level}-${i2}-${j2}-${k2}`,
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
  function generateItems(run2, levels) {
    var _a, _b, _c, _d;
    const runId = run2.runId;
    const round = ((_a = run2.freeze) == null ? void 0 : _a.round) || run2.round;
    const rng = new a(`items-${runId}-${round}`);
    const itemIds = new Set(run2.items.map((i2) => i2.id));
    const unlocked = unlockedLevel(round);
    const obtained = new Set(run2.items.map((item) => item.cardId));
    const initialPool = levels.filter((l2) => l2.level <= unlocked).flatMap((l2) => {
      const opened = l2.tileItems.some(
        (item) => isSuit(item.cardId) || obtained.has(item.cardId)
      );
      return opened ? l2.tileItems : [];
    });
    if (!initialPool.length) return [];
    const reroll = ((_b = run2.freeze) == null ? void 0 : _b.reroll) || run2.reroll;
    const start = ITEM_COUNT * reroll % initialPool.length;
    const shuffled = shuffle(initialPool, rng).filter((item) => !itemIds.has(item.id));
    const owned = /* @__PURE__ */ new Map();
    for (const item of run2.items) {
      if (item.reward) continue;
      owned.set(item.cardId, ((_c = owned.get(item.cardId)) != null ? _c : 0) + 1);
    }
    const items = [];
    const seen = /* @__PURE__ */ new Set();
    for (let step = 0; step < shuffled.length && items.length < ITEM_COUNT; step++) {
      const item = shuffled[(start + step) % shuffled.length];
      if (seen.has(item.id)) continue;
      const count = (_d = owned.get(item.cardId)) != null ? _d : 0;
      if (count >= MAX_COPIES_PER_CARD) continue;
      seen.add(item.id);
      owned.set(item.cardId, count + 1);
      items.push(item);
    }
    return items;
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
    const count = c$1(tiles2, (tile) => tile.material);
    count.bone = (count.bone || 0) + 1;
    const newCount = mergeCounts(count, path);
    const result = [];
    for (const [material, count2] of t$2(newCount)) {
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
    for (const [index, _2] of nextMaterials.entries()) {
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
      for (const [id, material] of t$2(updates)) {
        deck2.set(id, { id, material, cardId: item.cardId });
      }
      for (const id of removes) {
        deck2.del(id);
      }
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
  const KEY = "whatajong-leaderboard-v1";
  const MAX_ROWS = 20;
  function emptyBoard() {
    return { name: "", entries: [] };
  }
  function readRaw() {
    try {
      const value = wx.getStorageSync(KEY);
      return typeof value === "string" ? value : "";
    } catch (e2) {
      return "";
    }
  }
  function loadBoard() {
    const raw = readRaw();
    if (!raw) return emptyBoard();
    try {
      const parsed = JSON.parse(raw);
      const name = typeof parsed.name === "string" ? parsed.name : "";
      const entries = Array.isArray(parsed.entries) ? parsed.entries.filter(
        (entry) => !!entry && typeof entry.name === "string" && typeof entry.round === "number" && typeof entry.points === "number"
      ) : [];
      return { name, entries };
    } catch (e2) {
      return emptyBoard();
    }
  }
  function saveBoard(board) {
    wx.setStorageSync(KEY, JSON.stringify(board));
  }
  function better(next, current) {
    if (next.round !== current.round) return next.round > current.round;
    return next.points > current.points;
  }
  function publishScore(name, round, points) {
    const trimmed = name.trim();
    if (!trimmed) return loadBoard();
    const board = loadBoard();
    board.name = trimmed;
    const next = { name: trimmed, round: Math.max(0, round), points: Math.max(0, points) };
    const index = board.entries.findIndex((entry) => entry.name === trimmed);
    if (index < 0) board.entries.push(next);
    else if (better(next, board.entries[index])) board.entries[index] = next;
    board.entries.sort((a2, b2) => b2.round - a2.round || b2.points - a2.points || a2.name.localeCompare(b2.name));
    board.entries = board.entries.slice(0, MAX_ROWS);
    saveBoard(board);
    return board;
  }
  var define_ASSET_PACK_default = { "backgrounds/0.webp": "backgrounds/0.jpg", "backgrounds/1.webp": "backgrounds/1.jpg", "backgrounds/2.webp": "backgrounds/2.jpg", "backgrounds/3.webp": "backgrounds/3.jpg", "backgrounds/4.webp": "backgrounds/4.jpg", "backgrounds/5.webp": "backgrounds/5.jpg", "sprites/muzzle.webp": "sprites/muzzle.png", "sprites/smoke.webp": "sprites/smoke.png", "textures/2.webp": "textures/2.jpg", "tiles/bam1.webp": "tiles/bam1.png", "tiles/bam2.webp": "tiles/bam2.png", "tiles/bam3.webp": "tiles/bam3.png", "tiles/bam4.webp": "tiles/bam4.png", "tiles/bam5.webp": "tiles/bam5.png", "tiles/bam6.webp": "tiles/bam6.png", "tiles/bam7.webp": "tiles/bam7.png", "tiles/bam8.webp": "tiles/bam8.png", "tiles/bam9.webp": "tiles/bam9.png", "tiles/crack1.webp": "tiles/crack1.png", "tiles/crack2.webp": "tiles/crack2.png", "tiles/crack3.webp": "tiles/crack3.png", "tiles/crack4.webp": "tiles/crack4.png", "tiles/crack5.webp": "tiles/crack5.png", "tiles/crack6.webp": "tiles/crack6.png", "tiles/crack7.webp": "tiles/crack7.png", "tiles/crack8.webp": "tiles/crack8.png", "tiles/crack9.webp": "tiles/crack9.png", "tiles/dot1.webp": "tiles/dot1.png", "tiles/dot2.webp": "tiles/dot2.png", "tiles/dot3.webp": "tiles/dot3.png", "tiles/dot4.webp": "tiles/dot4.png", "tiles/dot5.webp": "tiles/dot5.png", "tiles/dot6.webp": "tiles/dot6.png", "tiles/dot7.webp": "tiles/dot7.png", "tiles/dot8.webp": "tiles/dot8.png", "tiles/dot9.webp": "tiles/dot9.png", "tiles/dragonb.webp": "tiles/dragonb.png", "tiles/dragong.webp": "tiles/dragong.png", "tiles/dragonk.webp": "tiles/dragonk.png", "tiles/dragonr.webp": "tiles/dragonr.png", "tiles/elementb1.webp": "tiles/elementb1.png", "tiles/elementb2.webp": "tiles/elementb2.png", "tiles/elementg1.webp": "tiles/elementg1.png", "tiles/elementg2.webp": "tiles/elementg2.png", "tiles/elementk1.webp": "tiles/elementk1.png", "tiles/elementk2.webp": "tiles/elementk2.png", "tiles/elementr1.webp": "tiles/elementr1.png", "tiles/elementr2.webp": "tiles/elementr2.png", "tiles/flower1.webp": "tiles/flower1.png", "tiles/flower2.webp": "tiles/flower2.png", "tiles/flower3.webp": "tiles/flower3.png", "tiles/frogb.webp": "tiles/frogb.png", "tiles/frogg.webp": "tiles/frogg.png", "tiles/frogr.webp": "tiles/frogr.png", "tiles/gemb.webp": "tiles/gemb.png", "tiles/gemg.webp": "tiles/gemg.png", "tiles/gemk.webp": "tiles/gemk.png", "tiles/gemr.webp": "tiles/gemr.png", "tiles/joker.webp": "tiles/joker.png", "tiles/lotusb.webp": "tiles/lotusb.png", "tiles/lotusg.webp": "tiles/lotusg.png", "tiles/lotusr.webp": "tiles/lotusr.png", "tiles/mutation1.webp": "tiles/mutation1.png", "tiles/mutation2.webp": "tiles/mutation2.png", "tiles/mutation3.webp": "tiles/mutation3.png", "tiles/phoenix.webp": "tiles/phoenix.png", "tiles/rabbitb.webp": "tiles/rabbitb.png", "tiles/rabbitg.webp": "tiles/rabbitg.png", "tiles/rabbitr.webp": "tiles/rabbitr.png", "tiles/shadowb.webp": "tiles/shadowb.png", "tiles/shadowg.webp": "tiles/shadowg.png", "tiles/shadowr.webp": "tiles/shadowr.png", "tiles/sparrowb.webp": "tiles/sparrowb.png", "tiles/sparrowg.webp": "tiles/sparrowg.png", "tiles/sparrowr.webp": "tiles/sparrowr.png", "tiles/taijitub1.webp": "tiles/taijitub1.png", "tiles/taijitub2.webp": "tiles/taijitub2.png", "tiles/taijitug1.webp": "tiles/taijitug1.png", "tiles/taijitug2.webp": "tiles/taijitug2.png", "tiles/taijitur1.webp": "tiles/taijitur1.png", "tiles/taijitur2.webp": "tiles/taijitur2.png", "tiles/winde.webp": "tiles/winde.png", "tiles/windn.webp": "tiles/windn.png", "tiles/winds.webp": "tiles/winds.png", "tiles/windw.webp": "tiles/windw.png" };
  const TILE_RATIO = 13 / 9;
  const DECK_CAPACITY = 163;
  let FONT = '"Microsoft YaHei", "PingFang SC", sans-serif';
  const DICTS = { zh, en: en$1 };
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
  let rankName = "";
  let rankDraft = "";
  let rankEntries = [];
  let rankKeyboard = false;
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
      (_2, key) => {
        var _a;
        return String((_a = vars[key]) != null ? _a : "");
      }
    );
  }
  function text() {
    return DICTS[resolveLocale(globalState.locale)];
  }
  function boot() {
    var _a, _b;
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
    const board = loadBoard();
    rankName = board.name;
    rankEntries = board.entries;
    (_a = wx.onKeyboardInput) == null ? void 0 : _a.call(wx, (res) => {
      if (view !== "rank") return;
      rankDraft = res.value.slice(0, 12);
    });
    (_b = wx.onKeyboardConfirm) == null ? void 0 : _b.call(wx, (res) => {
      if (view !== "rank") return;
      commitRankName(res.value);
    });
    wx.onTouchStart((event) => {
      var _a2, _b2;
      const touch = event.touches[0];
      if (!touch || !booted) return;
      const x2 = (_a2 = touch.x) != null ? _a2 : touch.clientX;
      const y2 = (_b2 = touch.y) != null ? _b2 : touch.clientY;
      const hit = [...hits].reverse().find(
        (box) => x2 >= box.x && x2 <= box.x + box.w && y2 >= box.y && y2 <= box.y + box.h
      );
      if (!hit && !upgradeItem && deckView && x2 >= deckView.x && x2 <= deckView.x + deckView.w && y2 >= deckView.y && y2 <= deckView.y + deckView.h) {
        deckDragging = true;
        deckLastY = y2;
        return;
      }
      if (!hit && helpView && x2 >= helpView.x && x2 <= helpView.x + helpView.w && y2 >= helpView.y && y2 <= helpView.y + helpView.h) {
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
      var _a2;
      if (!deckDragging) return;
      const touch = event.touches[0];
      if (!touch) return;
      const y2 = (_a2 = touch.y) != null ? _a2 : touch.clientY;
      deckScroll = Math.min(deckScrollMax, Math.max(0, deckScroll - (y2 - deckLastY)));
      deckLastY = y2;
    });
    wx.onTouchMove((event) => {
      var _a2;
      if (!helpDragging) return;
      const touch = event.touches[0];
      if (!touch) return;
      const y2 = (_a2 = touch.y) != null ? _a2 : touch.clientY;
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
    const dt2 = (now - speedStamp) / 1e3;
    if (dt2 < 0.3) return;
    const instant = Math.max(0, written - speedBytes) / dt2;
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
    const x2 = Math.max(12, safeLeft);
    const y2 = Math.max(12, safeTop);
    const right = Math.max(12, safeRight);
    const bottom = Math.max(12, safeBottom);
    return {
      x: x2,
      y: y2,
      w: Math.max(80, viewW - x2 - right),
      h: Math.max(80, viewH - y2 - bottom)
    };
  }
  function sheet(maxWidth = 480) {
    const area = frameBox();
    const w2 = Math.min(area.w, maxWidth);
    return { x: area.x + (area.w - w2) / 2, y: area.y, w: w2, h: area.h };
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
    playMusic(song);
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
  let chosenBackground = null;
  function backgroundIndex() {
    if (chosenBackground != null) return chosenBackground;
    const rnd = new a(`${run.runId}-${run.round}`);
    return Math.floor(rnd.next() * BOARD_BACKGROUNDS);
  }
  function backgroundFile() {
    return `backgrounds/${backgroundIndex()}.webp`;
  }
  function cycleBoardBackground() {
    chosenBackground = (backgroundIndex() + 1) % BOARD_BACKGROUNDS;
    play("click");
  }
  function drawBackgroundButton(x2, y2, w2, h2) {
    if (w2 < 44 || h2 < 24) return;
    if (boardTutorialLines().length || game.endCondition) return;
    button(x2, y2, w2, h2, text().common.background, cycleBoardBackground, "#2c5f8a");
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
    const w2 = image.width * scale;
    const h2 = image.height * scale;
    paintImage(image, (viewW - w2) / 2, (viewH - h2) / 2, w2, h2);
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
    panel(box.x, box.y, box.w, box.h);
    ctx.fillStyle = "#3a2a1a";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `48px ${FONT}`;
    ctx.fillText("消除屋", box.x + box.w / 2, box.y + box.h * 0.16, box.w - 32);
    const copy = text();
    const buttonH = Math.min(64, Math.max(44, box.h * 0.1));
    const buttonW = box.w - 48;
    const x2 = box.x + 24;
    const y0 = box.y + box.h * 0.3;
    const gap = Math.min(buttonH + 18, box.h * 0.52 / 3);
    menuButton(copy.common.play, "tiles/dragonr.webp", x2, y0, buttonW, buttonH, "#9c3b32", () => {
      view = "play";
      play("click");
    });
    menuButton(copy.common.help, "tiles/dragonb.webp", x2, y0 + gap, buttonW, buttonH, "#2c80ef", () => {
      helpStep = 0;
      view = "help";
      play("click");
    });
    menuButton(copy.settings.title, "tiles/dragong.webp", x2, y0 + gap * 2, buttonW, buttonH, "#3b9a36", () => {
      view = "settings";
      play("click");
    });
  }
  function standing() {
    const cleared = run.stage === "game" ? run.round - 1 : run.round;
    return { round: Math.max(0, cleared), points: Math.max(0, run.totalPoints) };
  }
  function showRankKeyboard() {
    var _a;
    rankKeyboard = true;
    (_a = wx.showKeyboard) == null ? void 0 : _a.call(wx, { defaultValue: rankDraft, maxLength: 12, confirmType: "done" });
  }
  function hideRankKeyboard() {
    var _a;
    if (!rankKeyboard) return;
    rankKeyboard = false;
    (_a = wx.hideKeyboard) == null ? void 0 : _a.call(wx);
  }
  function commitRankName(value) {
    const name = value.trim().slice(0, 12);
    if (!name) return;
    rankName = name;
    rankDraft = name;
    hideRankKeyboard();
    rankEntries = publishScore(name, standing().round, standing().points).entries;
    play("click");
  }
  function closeRank() {
    hideRankKeyboard();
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
    if (!rankName) drawRankName(box);
    else drawRankList(box);
    const bw = Math.min(240, box.w - 48);
    button(box.x + (box.w - bw) / 2, box.y + box.h - 72, bw, 48, copy.common.close, closeRank, "#4c4635");
  }
  function drawRankName(box) {
    const copy = text();
    ctx.fillStyle = "#3a2a1a";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `20px ${FONT}`;
    ctx.fillText(copy.leaderboard.prompt, box.x + box.w / 2, box.y + box.h * 0.28, box.w - 48);
    const field = { x: box.x + 32, y: box.y + box.h * 0.36, w: box.w - 64, h: 52 };
    ctx.fillStyle = "#fffaf3";
    roundRect(ctx, field.x, field.y, field.w, field.h, 12);
    ctx.fill();
    ctx.strokeStyle = "#8a5a2c";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = rankDraft ? "#3a2a1a" : "#b3ad9b";
    ctx.font = `22px ${FONT}`;
    ctx.fillText(rankDraft || copy.leaderboard.prompt, field.x + field.w / 2, field.y + field.h / 2, field.w - 24);
    hits.push({ ...field, onTap: showRankKeyboard });
    const bw = Math.min(240, box.w - 48);
    button(box.x + (box.w - bw) / 2, field.y + 76, bw, 48, copy.leaderboard.confirm, () => {
      commitRankName(rankDraft);
    }, "#3b9a36");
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
      const mine = entry.name === rankName;
      ctx.fillStyle = mine ? "rgba(59,154,54,0.18)" : "rgba(255,250,243,0.72)";
      roundRect(ctx, box.x + 20, y2, box.w - 40, rowH, 10);
      ctx.fill();
      ctx.fillStyle = "#3a2a1a";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.font = `18px ${FONT}`;
      ctx.fillText(`${index + 1}`, box.x + 32, y2 + rowH / 2);
      ctx.fillText(entry.name, box.x + 64, y2 + rowH / 2, box.w * 0.34);
      ctx.textAlign = "right";
      const progress2 = entry.round > 0 ? roundTitle(entry.round) : copy.leaderboard.unranked;
      ctx.font = `14px ${FONT}`;
      ctx.fillText(progress2, box.x + box.w - 32, y2 + 16, box.w * 0.42);
      ctx.font = `16px ${FONT}`;
      ctx.fillText(fill(copy.leaderboard.points, { points: entry.points }), box.x + box.w - 32, y2 + 34, box.w * 0.42);
    });
  }
  function menuButton(label, icon, x2, y2, w2, h2, fillColor, onTap) {
    button(x2, y2, w2, h2, label, onTap, fillColor);
    const image = images.get(icon);
    const iconH = Math.min(44, h2 - 12);
    const iconW = iconH * (30 / 44);
    if (image == null ? void 0 : image.width) paintImage(image, x2 + 14, y2 + (h2 - iconH) / 2, iconW, iconH);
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
  function drawHelpBody(stage, x2, y2, w2) {
    if (stage === "tiles") return drawHelpTiles(x2, y2, w2);
    if (stage === "board") return drawHelpBoard(x2, y2, w2);
    if (stage === "shop") return drawHelpShop(x2, y2, w2);
    return drawHelpMaterials(x2, y2, w2);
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
  function drawHelpTiles(x2, y2, w2) {
    const copy = text().tutorial;
    let cursor = y2;
    cursor += drawHelpBlock(0, cursor, () => drawHelpParagraph(copy.tiles1, x2, cursor, w2)) + 16;
    cursor += drawHelpBlock(1, cursor, () => {
      const textH = drawHelpParagraph(copy.tiles2, x2, cursor, w2);
      return textH + 8 + drawHelpPair(x2, cursor + textH + 8, w2, "bam8", "bam8");
    }) + 16;
    cursor += drawHelpBlock(2, cursor, () => {
      const textH = drawHelpParagraph(copy.tiles3, x2, cursor, w2);
      return textH + 8 + drawHelpFreeDiagram(x2, cursor + textH + 8, w2);
    }) + 16;
    cursor += drawHelpBlock(3, cursor, () => {
      const textH = drawHelpParagraph(copy.tiles4, x2, cursor, w2);
      return textH + 8 + drawHelpScoreRow(x2, cursor + textH + 8, w2, copy.tiles5);
    });
    return cursor - y2;
  }
  function drawHelpBoard(x2, y2, w2) {
    const copy = text().tutorial;
    let cursor = y2;
    const sections = [copy.board1, copy.board2, copy.board3];
    sections.forEach((source, index) => {
      cursor += drawHelpBlock(index, cursor, () => {
        const textH = drawHelpParagraph(source, x2, cursor, w2);
        const statY = cursor + textH + 8;
        if (index === 0) {
          const col = Math.min(120, (w2 - 12) / 2);
          drawStat(x2 + (w2 - col * 2 - 12) / 2, statY, col, text().common.points, "100", "bam", "help-points");
          drawStat(x2 + (w2 - col * 2 - 12) / 2 + col + 12, statY, col, text().common.penalty, "100", "black", "help-time");
        } else if (index === 1) {
          const col = Math.min(120, w2);
          drawStat(x2 + (w2 - col) / 2, statY, col, text().common.coins, "3", "crack", "help-coins");
        } else {
          const col = Math.min(120, w2);
          drawStat(x2 + (w2 - col) / 2, statY, col, text().common.moves, "4", "dot", "help-moves");
        }
        return textH + 8 + 50;
      }) + 18;
    });
    return cursor - y2;
  }
  function drawHelpShop(x2, y2, w2) {
    const copy = text().tutorial;
    let cursor = y2;
    cursor += drawHelpBlock(0, cursor, () => {
      const textH = drawHelpParagraph(copy.shop1, x2, cursor, w2);
      const tileW = 40;
      const rowY = cursor + textH + 8;
      const gap = 28;
      const itemW = tileW + 8;
      const left = x2 + (w2 - itemW * 2 - gap) / 2;
      const rowH = drawHelpOffer("bam1", 3, left, rowY, tileW);
      drawHelpOffer("dragonr", 3, left + itemW + gap, rowY, tileW);
      return textH + 8 + rowH;
    }) + 16;
    cursor += drawHelpBlock(1, cursor, () => {
      const textH = drawHelpParagraph(copy.shop2, x2, cursor, w2);
      return textH + 8 + drawHelpAction("dice", "bam", x2, cursor + textH + 8, w2);
    }) + 16;
    cursor += drawHelpBlock(2, cursor, () => {
      const textH = drawHelpParagraph(copy.shop3, x2, cursor, w2);
      return textH + 8 + drawHelpAction("snow", "dot", x2, cursor + textH + 8, w2);
    });
    return cursor - y2;
  }
  function drawHelpMaterials(x2, y2, w2) {
    const copy = text();
    let cursor = y2;
    cursor += drawHelpBlock(0, cursor, () => drawHelpParagraph(copy.tutorial.material1, x2, cursor, w2)) + 12;
    const rows = [
      ["b", "dot1", "topaz", "sapphire"],
      ["g", "dot1", "jade", "emerald"],
      ["r", "dot1", "garnet", "ruby"],
      ["k", "windw", "quartz", "obsidian"]
    ];
    rows.forEach((row, index) => {
      cursor += drawHelpBlock(index + 1, cursor, () => drawHelpMaterial(x2, cursor, w2, row[0], row[1], row[2], row[3])) + 10;
    });
    return cursor - y2;
  }
  function drawHelpMaterial(x2, y2, w2, color2, cardId, first, second) {
    const copy = text();
    const hue = hueFromColor(color2);
    const tileW = 26;
    const tileH = tileW * TILE_RATIO;
    const textH = 18 + 4 + 36;
    const h2 = Math.max(tileH, textH) + 20;
    ctx.fillStyle = alpha(getHueColor(hue)("60"), 0.2);
    roundRect(ctx, x2, y2, w2, h2, 8);
    ctx.fill();
    ctx.fillStyle = getHueColor(hue)("40");
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.font = `18px ${FONT}`;
    ctx.fillText(copy.color[color2], x2 + 12, y2 + 10, w2 * 0.45);
    drawHelpParagraph(copy.tutorial.material[color2], x2 + 12, y2 + 32, w2 - tileW * 3 - 36, 14);
    const tilesX = x2 + w2 - 12 - tileW * 3 - 12;
    const tileY = y2 + (h2 - tileH) / 2;
    ["bone", first, second].forEach((material, index) => {
      drawHelpTile(cardId, tilesX + index * (tileW + 6), tileY, tileW, material, 5);
    });
    return h2;
  }
  function drawHelpParagraph(source, x2, y2, w2, size = 16) {
    ctx.font = `${size}px ${FONT}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    const lines = wrapTutorial(tutorialPieces(source), w2);
    const lineH = size * 1.35;
    lines.forEach((line, index) => {
      let cursor = x2;
      for (const piece of line.pieces) {
        ctx.fillStyle = piece.hue ? getHueColor(piece.hue)("40") : getHueColor("dot")("30");
        ctx.fillText(piece.text, cursor, y2 + index * lineH);
        cursor += ctx.measureText(piece.text).width;
      }
    });
    return Math.max(lineH, lines.length * lineH);
  }
  function drawHelpTile(cardId, x2, y2, width, material = "bone", rotate = 0, highlight = false) {
    const height = width * TILE_RATIO;
    ctx.save();
    ctx.translate(x2 + width / 2, y2 + height / 2);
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
  function drawHelpPair(x2, y2, w2, left, right) {
    const tileW = 36;
    const gap = 14;
    const origin = x2 + (w2 - tileW * 2 - gap) / 2;
    drawHelpTile(left, origin, y2, tileW, "bone", -10);
    drawHelpTile(right, origin + tileW + gap, y2, tileW, "bone", 7);
    return tileW * TILE_RATIO;
  }
  function drawHelpFreeDiagram(x2, y2, w2) {
    const tileW = Math.min(34, (w2 - 8) / 4);
    const tileH = tileW * TILE_RATIO;
    const left = x2 + (w2 - tileW * 4) / 2;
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
  function drawHelpScoreRow(x2, y2, w2, label) {
    const tileW = 36;
    const gap = 12;
    const textW = 72;
    const origin = x2 + (w2 - tileW * 2 - gap * 2 - textW) / 2;
    drawHelpTile("dot1", origin, y2, tileW, "bone", -10);
    drawHelpTile("dot1", origin + tileW + gap, y2, tileW, "bone", 7);
    ctx.fillStyle = getHueColor("dot")("40");
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.font = `20px ${FONT}`;
    ctx.fillText(label, origin + tileW * 2 + gap * 2, y2 + tileW * TILE_RATIO / 2);
    return tileW * TILE_RATIO;
  }
  function drawHelpOffer(cardId, cost, x2, y2, tileW) {
    const tileH = tileW * TILE_RATIO;
    const side = tileH / 10;
    ctx.save();
    ctx.translate(x2 + tileW / 2, y2 + tileH / 2);
    ctx.rotate(-4 * Math.PI / 180);
    drawTilePair(cardId, -40 / 2, -57.77777777777778 / 2, tileW);
    ctx.restore();
    const label = `$${cost}`;
    ctx.font = `13px ${FONT}`;
    const pillW = Math.max(28, ctx.measureText(label).width + 14);
    drawCoinsPill(x2 + (tileW + side - pillW) / 2, y2 + tileH + side + 6, label);
    return tileH + side + 26;
  }
  function drawHelpAction(kind, hue, x2, y2, w2) {
    const tileW = 40;
    const tileH = tileW * TILE_RATIO;
    const left = x2 + (w2 - tileW) / 2;
    drawShopIcon(left, y2, tileW, tileH, hue, kind);
    ctx.font = `13px ${FONT}`;
    const pillW = Math.max(28, ctx.measureText("$0").width + 14);
    drawCoinsPill(x2 + (w2 - pillW) / 2, y2 + tileH + 8, "$0");
    return tileH + 28;
  }
  function drawHueButton(x2, y2, w2, h2, label, hue, onTap, disabled = false) {
    const shade = getHueColor(hue);
    ctx.save();
    ctx.globalAlpha *= disabled ? 0.35 : 1;
    const gradient = ctx.createLinearGradient(x2, y2, x2, y2 + h2);
    gradient.addColorStop(0, alpha(shade("50"), 0.7));
    gradient.addColorStop(1, alpha(shade("40"), 0.95));
    ctx.fillStyle = gradient;
    roundRect(ctx, x2, y2, w2, h2, 12);
    ctx.fill();
    ctx.strokeStyle = shade("30");
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = shade("90");
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `16px ${FONT}`;
    ctx.fillText(label, x2 + w2 / 2, y2 + h2 / 2, w2 - 12);
    ctx.restore();
    if (!disabled) hits.push({ x: x2, y: y2, w: w2, h: h2, onTap });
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
    if (!game.endCondition) button(top.x, y2 + btnH + 8, 64, btnH, copy.common.quickClear, quickClear, "#5c4d8a");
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
    if (!game.endCondition) {
      button(box.x, y2, box.w, btnH, copy.common.quickClear, quickClear, "#5c4d8a");
      y2 += btnH + gap;
    }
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
  function drawPointTime(x2, y2, w2) {
    const copy = text();
    const round = getRoundFor(run);
    const timeValue = game.time * round.timerPoints;
    const shownTime = Math.floor(timeValue);
    let cursor = y2;
    cursor += drawStat(x2, cursor, w2, copy.common.points, String(game.points), "bam", "points") + 6;
    cursor += drawStat(x2, cursor, w2, game.pause ? copy.common.paused : copy.common.penalty, String(shownTime), "black", "time", {
      bar: timeValue - shownTime,
      glow: game.pause ? "paused" : void 0
    });
    return cursor - y2;
  }
  function drawCoinMoves(x2, y2, w2) {
    const copy = text();
    const urgency = moveUrgency();
    const moveHue = urgency === "urgent" ? "crack" : urgency === "normal" ? "dot" : "bone";
    let cursor = y2;
    cursor += drawStat(x2, cursor, w2, copy.common.coins, String(game.coins), "crack", "coins") + 6;
    cursor += drawStat(x2, cursor, w2, copy.common.moves, String(countMoves()), moveHue, `moves-${moveHue}`, {
      glow: urgency === "normal" ? void 0 : urgency
    });
    return cursor - y2;
  }
  function drawRoundBadge(x2, y2, w2, round) {
    const titleH = 22;
    const valueH = 26;
    const h2 = titleH + valueH;
    const dot = getHueColor("dot");
    ctx.save();
    roundRect(ctx, x2, y2, w2, h2, 8);
    ctx.clip();
    ctx.fillStyle = dot("30");
    ctx.fillRect(x2, y2, w2, titleH);
    ctx.fillStyle = dot("90");
    ctx.fillRect(x2, y2 + titleH, w2, valueH);
    ctx.fillStyle = dot("90");
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `14px ${FONT}`;
    ctx.fillText(roundTitle(run.round), x2 + w2 / 2, y2 + titleH / 2, w2 - 8);
    ctx.fillStyle = dot("30");
    ctx.font = `bold 18px ${FONT}`;
    ctx.fillText(String(round.pointObjective), x2 + w2 / 2, y2 + titleH + valueH / 2, w2 - 12);
    ctx.restore();
    ctx.strokeStyle = dot("30");
    ctx.lineWidth = 2;
    roundRect(ctx, x2 + 1, y2 + 1, w2 - 2, h2 - 2, 7);
    ctx.stroke();
  }
  function drawStat(x2, y2, w2, label, value, hue, key, extra) {
    const labelH = 18;
    const pillH = 28;
    const h2 = labelH + 4 + pillH;
    const started = statClock(key, value);
    const elapsed = performance.now() - started;
    const pop = easeInOut(Math.min(1, elapsed / STAT_ANIM));
    if ((extra == null ? void 0 : extra.glow) === "paused") drawUrgencyGlow(x2 + w2 / 2, y2 + h2 / 2, "paused");
    if ((extra == null ? void 0 : extra.glow) && extra.glow !== "paused") drawUrgencyGlow(x2 + w2, y2 + h2, extra.glow);
    ctx.save();
    ctx.globalAlpha = 0.8 + 0.2 * pop;
    ctx.translate(x2 + w2 / 2, y2 + h2 / 2 - 5 * (1 - pop));
    ctx.scale(1.1 - 0.1 * pop, 1.1 - 0.1 * pop);
    ctx.translate(-w2 / 2, -50 / 2);
    const shade = getHueColor(hue);
    ctx.save();
    ctx.globalAlpha = 1;
    ctx.fillStyle = shade("90");
    roundRect(ctx, 0, 0, w2, labelH, 6);
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = shade("30");
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `14px ${FONT}`;
    ctx.fillText(label, w2 / 2, labelH / 2, w2 - 8);
    drawPill(0, labelH + 4, w2, pillH, hue, value, started, extra == null ? void 0 : extra.bar);
    ctx.restore();
    return h2;
  }
  function drawPill(x2, y2, w2, h2, hue, value, started, bar) {
    const shade = getHueColor(hue);
    ctx.save();
    roundRect(ctx, x2, y2, w2, h2, 8);
    ctx.clip();
    const gradient = ctx.createLinearGradient(x2, y2, x2, y2 + h2);
    gradient.addColorStop(0, alpha(shade("50"), 0.8));
    gradient.addColorStop(1, alpha(shade("40"), 0.9));
    ctx.fillStyle = gradient;
    ctx.fillRect(x2, y2, w2, h2);
    if (bar && bar > 0) {
      ctx.fillStyle = "#f3a04e";
      ctx.fillRect(x2, y2, w2 * Math.min(1, bar), h2);
    }
    ctx.restore();
    ctx.strokeStyle = shade("30");
    ctx.lineWidth = 1;
    roundRect(ctx, x2 + 0.5, y2 + 0.5, w2 - 1, h2 - 1, 8);
    ctx.stroke();
    ctx.strokeStyle = alpha(shade("30"), 0.18);
    ctx.lineWidth = 3;
    roundRect(ctx, x2 - 1.5, y2 - 1.5, w2 + 3, h2 + 3, 10);
    ctx.stroke();
    drawFallingValue(value, x2 + w2 / 2, y2 + h2 / 2, w2 - 12, started);
  }
  function drawFallingValue(value, x2, y2, maxW, started) {
    ctx.save();
    ctx.fillStyle = "#fffaf3";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.font = "bold 18px " + FONT;
    const width = ctx.measureText(value).width;
    const scale = width > maxW ? maxW / width : 1;
    ctx.translate(x2, y2);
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
  function drawUrgencyGlow(x2, y2, kind) {
    const wave = Math.sin(Math.PI * (performance.now() % 1500) / 1500);
    const radius = 110 * (0.9 + 0.1 * wave);
    const strength = kind === "urgent" ? 0.3 : kind === "mild" ? 0.1 : 0.2;
    const color2 = kind === "urgent" ? getHueColor("crack")("60") : kind === "paused" ? getHueColor("black")("60") : getHueColor("bone")("60");
    const gradient = ctx.createRadialGradient(x2, y2, 0, x2, y2, radius);
    gradient.addColorStop(0, alpha(color2, strength * (1 - wave)));
    gradient.addColorStop(1, alpha(color2, 0));
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x2, y2, radius, 0, Math.PI * 2);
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
  let clearClock = 0;
  let clearStreak = 0;
  function chooseTile(tileId) {
    var _a, _b, _c, _d;
    const removed = tiles.filterBy({ deleted: true }).length;
    const dragon = (_a = game.dragonRun) == null ? void 0 : _a.combo;
    const phoenix = (_b = game.phoenixRun) == null ? void 0 : _b.combo;
    selectTile({ tileDb: tiles, game, tileId });
    if (tiles.filterBy({ deleted: true }).length > removed) playClearCombo();
    playRunCombo(dragon, (_c = game.dragonRun) == null ? void 0 : _c.combo, "dragon", "grunt", "end_dragon");
    playRunCombo(phoenix, (_d = game.phoenixRun) == null ? void 0 : _d.combo, "phoenix", "screech", "end_phoenix");
  }
  function playClearCombo() {
    const now = Date.now();
    if (!clearClock || now - clearClock > 3e3) clearStreak = 0;
    else {
      clearStreak += 1;
      const voice = CLEAR_VOICES[clearStreak - 3];
      if (voice) play(voice);
    }
    clearClock = now;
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
      const z2 = Math.random();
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
        max: 1e3 + (1 - z2) * 1e3,
        size: 4 + z2 * 8,
        alpha: 0.25 + z2 * 0.55
      });
    }
    if (specks.length > 80) specks.splice(0, specks.length - 80);
  }
  function drawSpecks() {
    const now = performance.now();
    const dt2 = speckClock ? Math.min(0.05, (now - speckClock) / 1e3) : 0.016;
    speckClock = now;
    ctx.save();
    for (let i2 = specks.length - 1; i2 >= 0; i2--) {
      const speck = specks[i2];
      speck.life += dt2 * 1e3;
      speck.x += speck.vx * dt2;
      speck.y += speck.vy * dt2;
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
  function drawScorePill(label, x2, y2, fill2) {
    const width = ctx.measureText(label).width + 16;
    const height = 22;
    ctx.fillStyle = fill2;
    roundRect(ctx, x2 - width / 2, y2 - height / 2, width, height, 11);
    ctx.fill();
    ctx.fillStyle = "#fffaf3";
    ctx.fillText(label, x2, y2);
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
    const shown = [...alive, ...fading].sort((a2, b2) => a2.box.z - b2.box.z);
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
  function traceTileSide(x2, y2, w2, h2, radius, depth) {
    ctx.beginPath();
    ctx.moveTo(x2, y2 + radius);
    ctx.lineTo(x2, y2 + h2 - radius);
    ctx.quadraticCurveTo(x2, y2 + h2, x2 + depth, y2 + h2 + depth);
    ctx.lineTo(x2 + w2 - radius + depth, y2 + h2 + depth);
    ctx.arc(x2 + w2 - radius + depth, y2 + h2 - radius + depth, radius, Math.PI / 2, 0, true);
    ctx.lineTo(x2 + w2 + depth, y2 + depth + radius);
    ctx.quadraticCurveTo(x2 + w2 + depth, y2 + depth, x2 + w2, y2);
    ctx.lineTo(x2 + radius, y2);
    ctx.arc(x2 + radius, y2 + radius, radius, -Math.PI / 2, Math.PI, true);
    ctx.closePath();
  }
  function traceBottomSide(x2, y2, w2, h2, radius, depth) {
    ctx.beginPath();
    ctx.moveTo(x2, y2 + h2 - radius);
    ctx.quadraticCurveTo(x2, y2 + h2, x2 + depth, y2 + h2 + depth);
    ctx.lineTo(x2 + w2 - radius + depth, y2 + h2 + depth);
    ctx.arc(x2 + w2 - radius + depth, y2 + h2 - radius + depth, radius, Math.PI / 2, 0, true);
    ctx.lineTo(x2 + w2, y2 + h2 - radius);
    ctx.arc(x2 + w2 - radius, y2 + h2 - radius, radius, 0, Math.PI / 2);
    ctx.lineTo(x2 + radius, y2 + h2);
    ctx.arc(x2 + radius, y2 + h2 - radius, radius, Math.PI / 2, Math.PI);
    ctx.closePath();
  }
  const tileBlocks = /* @__PURE__ */ new Map();
  let tileBlockFailed = false;
  function paintTileBlock(w2, h2, material) {
    const dw = Math.max(1, Math.round(w2));
    const dh = Math.max(1, Math.round(h2));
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
  function drawTileBlock(x2, y2, w2, h2, material, fade = 1) {
    const depth = h2 / 10;
    const radius = Math.max(2, Math.min(w2 / 10, h2 / 2));
    const hue = hueFromMaterial(material);
    const shade = getHueColor(hue);
    const shiny = isShiny(material);
    ctx.save();
    const side = ctx.createLinearGradient(x2, y2, x2 + w2 + depth, y2 + h2 + depth);
    side.addColorStop(0, shade(shiny ? "10" : "50"));
    side.addColorStop(0.5, shade(shiny ? "10" : "50"));
    side.addColorStop(0.52, shade(shiny ? "20" : "60"));
    side.addColorStop(1, shade(shiny ? "30" : "70"));
    ctx.globalAlpha = Math.min(1, opacity(material) * 1.7) * fade;
    ctx.fillStyle = side;
    traceTileSide(x2, y2, w2, h2, radius, depth);
    ctx.fill();
    const bottom = ctx.createLinearGradient(x2, y2 + h2, x2, y2 + h2 + depth);
    bottom.addColorStop(0, shade(shiny ? "20" : "50"));
    bottom.addColorStop(1, shade(shiny ? "10" : "30"));
    ctx.fillStyle = bottom;
    traceBottomSide(x2, y2, w2, h2, radius, depth);
    ctx.fill();
    const face = ctx.createLinearGradient(x2, y2 + h2, x2 + w2, y2);
    face.addColorStop(0, shade(shiny ? "20" : "80"));
    face.addColorStop(0.5, shade(shiny ? "30" : "90"));
    face.addColorStop(1, shade(shiny ? "30" : "90"));
    ctx.globalAlpha = opacity(material) * fade;
    ctx.fillStyle = face;
    roundRect(ctx, x2, y2, w2, h2, radius);
    ctx.fill();
    ctx.globalAlpha = fade;
    ctx.strokeStyle = shade(shiny ? "60" : material === "bone" ? "90" : "80");
    ctx.lineWidth = 1;
    roundRect(ctx, x2 + 0.5, y2 + 0.5, w2 - 1, h2 - 1, radius);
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
      const x2 = fall.startX + (fall.endX - fall.startX) * t2;
      const y2 = viewH * 1.1 * t2;
      ctx.save();
      ctx.globalAlpha *= t2 < 0.5 ? t2 / 0.5 * 0.7 : 0.7;
      ctx.translate(x2 + width / 2, y2 + width * TILE_RATIO / 2);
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
  function drawRevealText(label, x2, y2, w2, size, hue, shade, start, duration, distance) {
    const motion = revealMotion(start, duration, distance);
    ctx.save();
    ctx.globalAlpha *= motion.alpha;
    ctx.translate(x2 + w2 / 2, y2 + size / 2 + motion.y);
    ctx.scale(motion.scale, motion.scale);
    ctx.fillStyle = getHueColor(hue)(shade);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `${size}px ${FONT}`;
    ctx.fillText(label, 0, 0, w2);
    ctx.restore();
  }
  function detailCardHeight(rows) {
    return 24 + rows * 26 + Math.max(0, rows - 1) * 8;
  }
  function drawDetailCard(x2, y2, w2, hue, rows, start) {
    const h2 = detailCardHeight(rows.length);
    const motion = revealMotion(start, 400, -30);
    const shade = getHueColor(hue);
    ctx.save();
    ctx.globalAlpha *= motion.alpha;
    ctx.translate(x2 + w2 / 2, y2 + h2 / 2 + motion.y);
    ctx.scale(motion.scale, motion.scale);
    ctx.translate(-(w2 / 2), -(h2 / 2));
    const gradient = ctx.createLinearGradient(0, 0, w2, 0);
    gradient.addColorStop(0, alpha(shade("50"), 0.4));
    gradient.addColorStop(1, alpha(shade("50"), 0.2));
    ctx.fillStyle = gradient;
    roundRect(ctx, 0, 0, w2, h2, 8);
    ctx.fill();
    ctx.strokeStyle = alpha(shade("40"), 0.2);
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.font = `16px ${FONT}`;
    ctx.textBaseline = "middle";
    const valueX = Math.min(w2 * 0.72, Math.max(...rows.map((row) => ctx.measureText(row.label).width)) + 44);
    rows.forEach((row, index) => {
      const rowY = 12 + index * 34 + 13;
      ctx.textAlign = "left";
      ctx.fillStyle = shade("40");
      ctx.fillText(row.label, 12, rowY, Math.max(20, valueX - 20));
      ctx.fillStyle = shade("30");
      ctx.fillText(row.value, valueX, rowY, Math.max(20, w2 - valueX - 12));
    });
    ctx.restore();
    return h2;
  }
  function drawRevealButton(x2, y2, columnW, label, hue, start, onTap) {
    ctx.font = `18px ${FONT}`;
    const w2 = Math.min(columnW, Math.max(168, ctx.measureText(label).width + 48));
    const h2 = 48;
    const motion = revealMotion(start, 200, 24);
    const left = x2 + (columnW - w2) / 2;
    const shade = getHueColor(hue);
    ctx.save();
    ctx.globalAlpha *= motion.alpha;
    ctx.translate(left + w2 / 2, y2 + h2 / 2 + motion.y);
    ctx.scale(motion.scale, motion.scale);
    ctx.translate(-(w2 / 2), -24);
    const gradient = ctx.createLinearGradient(0, 0, 0, h2);
    gradient.addColorStop(0, alpha(shade("50"), 0.7));
    gradient.addColorStop(1, alpha(shade("40"), 0.9));
    ctx.fillStyle = gradient;
    roundRect(ctx, 0, 0, w2, h2, 16);
    ctx.fill();
    ctx.strokeStyle = shade("30");
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = shade("90");
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `18px ${FONT}`;
    ctx.fillText(label, w2 / 2, h2 / 2, w2 - 20);
    ctx.restore();
    if (motion.alpha > 0.4) {
      hits.push({ x: left, y: y2 + motion.y, w: w2, h: h2, onTap });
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
    if (rankName) rankEntries = publishScore(rankName, standing().round, standing().points).entries;
    play("click");
  }
  function quickClear() {
    if (run.stage !== "game" || game.endCondition) return;
    const round = getRoundFor(run);
    const penalty = getPenalty(game.time, round);
    batch(() => {
      const needed = round.pointObjective + penalty;
      if (game.points < needed) game.points = needed;
      game.pause = true;
      game.endCondition = "empty-board";
    });
    play("won");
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
    rewardCatalog = shuffle(T$1(level.tileItems, (item) => item.cardId), rng);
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
    const removed = sandboxDb.filterBy({ deleted: true }).length;
    const dragon = (_a = sandboxGame.dragonRun) == null ? void 0 : _a.combo;
    const phoenix = (_b = sandboxGame.phoenixRun) == null ? void 0 : _b.combo;
    play("click");
    selectTile({ tileDb: sandboxDb, game: sandboxGame, tileId });
    if (sandboxDb.filterBy({ deleted: true }).length > removed) playClearCombo();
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
    const x2 = area.x + (area.w - columnW) / 2;
    let y2 = area.y + 4;
    const title = (level == null ? void 0 : level.rewards) === 1 ? `${copy.runReward.title} ${copy.runReward.subtitle}` : copy.runReward.title;
    ctx.fillStyle = getHueColor("dot")("40");
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `26px ${FONT}`;
    ctx.fillText(title, x2 + columnW / 2, y2 + 16, columnW);
    y2 += 36;
    ctx.fillStyle = getHueColor("dot")("50");
    ctx.font = `22px ${FONT}`;
    const heading = (level == null ? void 0 : level.rewards) === 1 && picked[0] ? rewardLabel(picked[0].cardId) : copy.suit[suit];
    ctx.fillText(heading, x2 + columnW / 2, y2 + 14, columnW);
    y2 += 36;
    y2 += drawRewardTiles(x2, y2, columnW, rewardCatalog, new Set(picked.map((item) => item.cardId))) + 12;
    const explanation = suit in copy.tileDetails.explanation ? plain(copy.tileDetails.explanation[suit]) : "";
    ctx.fillStyle = getHueColor("dot")("30");
    wrapText(explanation, x2, y2, columnW, 22, "16px", getHueColor("dot")("30"));
    const lines = Math.max(1, explanation.split("\n").length + Math.floor(explanation.length / 28));
    y2 += lines * 22 + 12;
    const sandboxBottom = area.y + area.h - 68;
    if (sandboxDb && sandboxGame && y2 < sandboxBottom - 40) {
      drawSandbox(x2, y2, columnW, sandboxBottom - y2);
    }
    ctx.restore();
    const count = sandboxStarted ? Math.max(0, 3 - Math.floor((performance.now() - sandboxStarted) / 1e3)) : 3;
    const ready = count === 0 || !!(sandboxGame == null ? void 0 : sandboxGame.endCondition);
    if (ready) {
      drawRevealButton(x2, area.y + area.h - 56, columnW, copy.common.goToShop, "dot", sandboxStarted + 200, () => {
        batch(() => {
          for (const item of picked) buyTile({ run, item, deck, reward: true });
          run.stage = "shop";
        });
        play("click");
      });
    } else {
      drawRewardTip(x2, area.y + area.h - 48, columnW, copy.runReward.solvePuzzle, count);
    }
  }
  function drawRewardPaper() {
    const image = images.get("textures/2.webp");
    if (!(image == null ? void 0 : image.width)) {
      ctx.fillStyle = "#f4efe4";
      ctx.fillRect(0, 0, viewW, viewH);
    } else {
      for (let y2 = 0; y2 < viewH; y2 += image.height) {
        for (let x2 = 0; x2 < viewW; x2 += image.width) paintImage(image, x2, y2, image.width, image.height);
      }
    }
    const wash = ctx.createLinearGradient(0, 0, 0, viewH);
    wash.addColorStop(0, alpha(getHueColor("dot")("60"), 0.1));
    wash.addColorStop(1, alpha(getHueColor("dot")("60"), 0.3));
    ctx.fillStyle = wash;
    ctx.fillRect(0, 0, viewW, viewH);
  }
  function drawRewardTiles(x2, y2, w2, items, selected) {
    if (!items.length) return 0;
    const gap = 8;
    const columns = Math.max(1, Math.min(items.length, Math.floor(w2 / 48)));
    const tileW = Math.min(44, (w2 - gap * (columns - 1)) / columns);
    const tileH = tileW * TILE_RATIO;
    const rows = Math.ceil(items.length / columns);
    items.forEach((item, index) => {
      const col = index % columns;
      const row = Math.floor(index / columns);
      const rowW = Math.min(columns, items.length - row * columns) * tileW + (Math.min(columns, items.length - row * columns) - 1) * gap;
      const left = x2 + (w2 - rowW) / 2;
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
  function drawRewardTip(x2, y2, w2, label, count) {
    const jump2 = Math.sin(performance.now() / 1e3 * Math.PI * 2) * 5;
    const opacity2 = count >= 3 ? 0.6 : count === 2 ? 0.4 : 0.2;
    ctx.save();
    ctx.globalAlpha *= opacity2;
    ctx.fillStyle = getHueColor("dot")("30");
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `18px ${FONT}`;
    ctx.fillText(`↑ ${label}`, x2 + w2 / 2, y2 + jump2, w2);
    ctx.restore();
  }
  function drawSandbox(x2, y2, w2, h2) {
    if (!sandboxDb || !sandboxGame) return;
    const shade = getHueColor("dot");
    ctx.fillStyle = alpha(shade("30"), 0.1);
    roundRect(ctx, x2, y2, w2, h2, 8);
    ctx.fill();
    const pad = 16;
    const header = 56;
    const innerW = w2 - pad * 2;
    const fitted = Math.min(innerW / (4 + TILE_RATIO / 10), Math.max(8, h2 - header - 8) / (TILE_RATIO * 2.1));
    const tileW = Math.max(8, Math.min(48, fitted));
    const tileH = tileW * TILE_RATIO;
    const side = tileH / 10;
    const spanW = tileW * 4 + side;
    const spanH = tileH * 2 + side;
    const originX = x2 + (w2 - spanW) / 2 + side;
    const originY = y2 + header + Math.max(0, (h2 - header - spanH) / 2) + side;
    drawStat(x2 + 12, y2 + 6, Math.min(120, w2 * 0.4), text().common.points, String(sandboxGame.points), "bam", "sandbox-points");
    if (sandboxSuit === "rabbit") {
      drawStat(x2 + w2 - Math.min(120, w2 * 0.4) - 12, y2 + 8, Math.min(120, w2 * 0.4), text().common.coins, String(sandboxGame.coins), "crack", "sandbox-coins");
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
    const shown = [...alive, ...fading].sort((a2, b2) => a2.box.z - b2.box.z);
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
    roundRect(ctx, x2, y2, w2, h2, 8);
    ctx.fill();
    hits.push({ x: x2, y: y2, w: w2, h: h2, onTap: () => {
    } });
    ctx.fillStyle = getHueColor(win ? "bam" : "crack")("90");
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `22px ${FONT}`;
    ctx.fillText(sandboxResultText(result), x2 + w2 / 2, y2 + h2 / 2 - 28, w2 - 24);
    const label = text().runReward.playAgain;
    const bw = Math.min(180, w2 - 32);
    button(x2 + (w2 - bw) / 2, y2 + h2 / 2 + 8, bw, 40, label, () => resetSandbox(), win ? "#043a03" : "#3b0306");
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
      for (let x2 = 0; x2 < viewW; x2 += image.width) paintImage(image, x2, y2, image.width, image.height);
    }
    ctx.restore();
  }
  function drawShopItems(x2, y2, w2) {
    var _a;
    const copy = text();
    const items = generateItems(run, getRunLevels(run.runId)).filter((item) => item == null ? void 0 : item.cardId);
    const frozen = !!((_a = run.freeze) == null ? void 0 : _a.active);
    const count = items.length + 2;
    const pad = 10;
    let gap = w2 > 560 ? 14 : 8;
    let slotW = (w2 - pad * 2 - gap * (count - 1)) / count;
    if (slotW < 34) {
      gap = 4;
      slotW = (w2 - pad * 2 - gap * (count - 1)) / count;
    }
    slotW = Math.min(60, Math.max(28, slotW));
    const rowW = count * slotW + (count - 1) * gap;
    const rowX = x2 + (w2 - rowW) / 2;
    const tileW = Math.min(46, (slotW - 2) / (1 + TILE_RATIO / 10));
    const tileH = tileW * TILE_RATIO;
    const pairH = tileH * 1.1;
    const titleH = 26;
    const rowH = pairH + 8 + 18;
    const rowY = y2 + pad + titleH + 14;
    const areaH = rowY - y2 + rowH + pad;
    ctx.fillStyle = alpha(getHueColor("crack")("70"), 0.3);
    roundRect(ctx, x2, y2, w2, areaH, 12);
    ctx.fill();
    ctx.fillStyle = getHueColor("crack")("30");
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.font = `16px ${FONT}`;
    ctx.fillText(copy.shop.buyTiles, x2 + pad, y2 + pad + titleH / 2, w2 * 0.42);
    ctx.font = `13px ${FONT}`;
    const money = `$${run.money}`;
    const pillW = Math.max(32, ctx.measureText(money).width + 14);
    const right = x2 + w2 - pad;
    drawCoinsPill(right - pillW, y2 + pad + (titleH - 18) / 2, money);
    ctx.fillStyle = getHueColor("crack")("30");
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.font = `14px ${FONT}`;
    ctx.fillText(copy.common.coins, right - pillW - 6, y2 + pad + titleH / 2);
    items.forEach((item, index) => {
      const same = deck.filterBy({ cardId: item.cardId });
      const upgrading = getCard(item.cardId).colors.some((color2) => getNextMaterial(same, color2) !== "bone");
      drawShopSlot({
        id: item.id,
        index,
        x: rowX + index * (slotW + gap),
        y: rowY,
        w: slotW,
        h: rowH,
        tileW,
        pairH,
        disabled: frozen || item.cost > run.money || deck.size >= DECK_CAPACITY,
        frozen,
        selected: (upgradeItem == null ? void 0 : upgradeItem.id) === item.id,
        pulse: upgrading && !frozen,
        cost: item.cost,
        onTap: () => onShopItem(item),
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
    hits.push({ x: slot.x, y: slot.y, w: slot.w, h: slot.h, onTap: slot.onTap });
    if (!slot.spotlight) return;
    noteTutorialFocus({ x: slot.x - 4, y: slot.y - 8, w: slot.w + 8, h: slot.h + 10 }, () => {
      drawShopSlot({ ...slot, spotlight: false });
    });
  }
  function drawOwnedDeck(x2, y2, w2, h2) {
    if (h2 < 36) return;
    const copy = text();
    ctx.fillStyle = alpha(getHueColor("dot")("70"), 0.3);
    roundRect(ctx, x2, y2, w2, h2, 12);
    ctx.fill();
    const pad = 10;
    ctx.fillStyle = getHueColor("dot")("30");
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.font = `16px ${FONT}`;
    ctx.fillText(
      `${copy.common.yourDeck} (${deck.all.length * 2} / ${DECK_CAPACITY})`,
      x2 + pad,
      y2 + 18,
      w2 - pad * 2
    );
    const view2 = { x: x2 + pad, y: y2 + 34, w: w2 - pad * 2, h: Math.max(0, h2 - 44) };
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
    return [...deck.all].sort((a2, b2) => {
      var _a, _b;
      const left = getCard(a2.cardId);
      const right = getCard(b2.cardId);
      const orderDelta = ((_a = order[left.suit]) != null ? _a : 99) - ((_b = order[right.suit]) != null ? _b : 99);
      if (orderDelta !== 0) return orderDelta;
      if (left.suit !== right.suit) return left.suit < right.suit ? -1 : 1;
      if (left.rank === right.rank) return 0;
      return left.rank < right.rank ? -1 : 1;
    });
  }
  function drawTilePair(cardId, x2, y2, width, material = "bone", fade = 1) {
    const side = width * TILE_RATIO / 10;
    drawLooseTile(cardId, x2 + side, y2 + side, width, material, fade);
    drawLooseTile(cardId, x2, y2, width, material, fade);
  }
  function drawShopIcon(x2, y2, tileW, tileH, hue, kind) {
    const size = Math.min(tileW, 45);
    const ix = x2 + (tileW - size) / 2;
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
  function drawCoinsPill(x2, y2, label) {
    const crack = getHueColor("crack");
    ctx.font = `13px ${FONT}`;
    const w2 = Math.max(28, ctx.measureText(label).width + 14);
    const h2 = 18;
    const gradient = ctx.createLinearGradient(x2, y2, x2, y2 + h2);
    gradient.addColorStop(0, alpha(crack("50"), 0.85));
    gradient.addColorStop(1, alpha(crack("40"), 0.95));
    ctx.fillStyle = gradient;
    roundRect(ctx, x2, y2, w2, h2, 9);
    ctx.fill();
    ctx.strokeStyle = crack("30");
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = crack("90");
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, x2 + w2 / 2, y2 + h2 / 2);
    return w2;
  }
  function drawBoneButton(x2, y2, w2, h2, label, onTap) {
    const shade = getHueColor("bone");
    const gradient = ctx.createLinearGradient(x2, y2, x2, y2 + h2);
    gradient.addColorStop(0, alpha(shade("60"), 0.9));
    gradient.addColorStop(1, alpha(shade("50"), 0.98));
    ctx.fillStyle = gradient;
    roundRect(ctx, x2, y2, w2, h2, 10);
    ctx.fill();
    ctx.strokeStyle = shade("30");
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = shade("90");
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `18px ${FONT}`;
    ctx.fillText(label, x2 + w2 / 2, y2 + h2 / 2, w2 - 16);
    hits.push({ x: x2, y: y2, w: w2, h: h2, onTap });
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
    let x2 = (viewW - total) / 2;
    materials.forEach((material, index) => {
      if (index > 0) {
        ctx.fillStyle = getHueColor("bone")("10");
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `22px ${FONT}`;
        ctx.fillText(index === materials.length - 1 ? "=" : "+", x2 + gap + markW / 2, y2 + tileH / 2);
        x2 += gap * 2 + markW;
      }
      ctx.save();
      ctx.translate(x2 + tileW / 2, y2 + tileH / 2);
      ctx.rotate(5 * Math.PI / 180);
      ctx.translate(-32 / 2, -46.22222222222222 / 2);
      drawLooseTile("dot1", 0, 0, tileW, material);
      ctx.restore();
      x2 += tileW;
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
    const w2 = Math.min(440, viewW - 32);
    const h2 = Math.min(viewH - 32, 108 + rows * 60 + 64);
    const x2 = (viewW - w2) / 2;
    const y2 = Math.max(16, (viewH - h2) / 2);
    hits.push({ x: x2, y: y2, w: w2, h: h2, onTap: () => {
    } });
    panel(x2, y2, w2, h2);
    ctx.fillStyle = "#3a2a1a";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `24px ${FONT}`;
    ctx.fillText(copy.shop.upgrade.title, x2 + w2 / 2, y2 + 36, w2 - 24);
    const same = deck.filterBy({ cardId: item.cardId });
    const gridBox = { x: x2 + 16, y: y2 + 64, w: w2 - 32, h: rows * 60 };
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
    const bw = Math.min(140, w2 - 32);
    button(x2 + (w2 - bw) / 2, y2 + h2 - 56, bw, 44, copy.common.close, () => {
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
  function drawLooseTile(cardId, x2, y2, width, material = "bone", fade = 1) {
    var _a;
    const height = width * TILE_RATIO;
    const image = (_a = images.get(`tiles/${cardId}.webp`)) != null ? _a : images.get(`tiles/${cardId}1.webp`);
    drawTileBlock(x2, y2, width, height, material, fade);
    if (image == null ? void 0 : image.width) {
      const padX = Math.max(1, width * 0.05);
      const padY = padX * TILE_RATIO;
      ctx.save();
      ctx.globalAlpha = fade;
      paintImage(image, x2 + padX, y2 + padY, width - padX * 2, height - padY * 2);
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
        let x2 = (viewW - line.width) / 2;
        for (const piece of line.pieces) {
          ctx.fillStyle = piece.hue ? getHueColor(piece.hue)("40") : bone;
          ctx.fillText(piece.text, x2, y2 + lineH / 2);
          x2 += ctx.measureText(piece.text).width;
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
  function panel(x2, y2, w2, h2) {
    ctx.fillStyle = "rgba(255,250,243,0.92)";
    roundRect(ctx, x2, y2, w2, h2, 16);
    ctx.fill();
  }
  function button(x2, y2, w2, h2, label, onTap, fillColor) {
    ctx.fillStyle = fillColor;
    roundRect(ctx, x2, y2, w2, h2, 10);
    ctx.fill();
    ctx.fillStyle = "#fffaf3";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `18px ${FONT}`;
    ctx.fillText(label, x2 + w2 / 2, y2 + h2 / 2, w2 - 16);
    hits.push({ x: x2, y: y2, w: w2, h: h2, onTap });
  }
  function wrapText(message, x2, y2, width, lineHeight, fontSize, color2 = "#3a2a1a") {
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
        ctx.fillText(rest.slice(0, count), x2, cursor);
        rest = rest.slice(count);
        cursor += lineHeight;
      }
      if (line.length === 0) cursor += lineHeight;
    }
  }
  function roundRect(context, x2, y2, w2, h2, r2) {
    const radius = Math.max(0, Math.min(r2, w2 / 2, h2 / 2));
    context.beginPath();
    context.moveTo(x2 + radius, y2);
    context.arcTo(x2 + w2, y2, x2 + w2, y2 + h2, radius);
    context.arcTo(x2 + w2, y2 + h2, x2, y2 + h2, radius);
    context.arcTo(x2, y2 + h2, x2, y2, radius);
    context.arcTo(x2, y2, x2 + w2, y2, radius);
    context.closePath();
  }
  if (typeof wx !== "undefined") boot();
})();
