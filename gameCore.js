export class Game {
  constructor(canvas, ctx, assets) {
    this.canvas = canvas
    this.ctx = ctx
    this.assets = assets
    this.width = canvas.width
    this.height = canvas.height
    
    this.currentScene = 'start'
    this.selectedLevel = null
    this.gamePaused = false
    this.tutorialMode = false
    this.tutorialStep = 0
    
    this.player = {
      x: this.width / 2,
      y: this.height * 0.65,
      width: 50,
      height: 50,
      hp: 100,
      maxHp: 100,
      mp: 50,
      maxMp: 100,
      spirit: 0,
      maxSpirit: 100,
      attack: 10,
      defense: 5,
      speed: 150,
      critRate: 0.1,
      critDamage: 0.5,
      direction: 'down',
      isAttacking: false,
      attackFrame: 0,
      isUsingUltimate: false,
      ultimateFrame: 0,
      invincible: false,
      invincibleTime: 0,
      walkFrame: 0,
      walkTimer: 0,
      gold: 0,
      level: 1,
      exp: 0,
      expToLevel: 100,
      dashCooldown: 0,
      isDashing: false,
      dashFrame: 0
    }
    
    this.skills = {
      slot1: null,
      slot2: null,
      slot3: null
    }
    
    this.allSkills = {
      quxufu: {
        id: 'quxufu',
        name: '驱邪符',
        desc: '发射符咒攻击敌人',
        type: 'attack',
        damage: 30,
        cooldown: 3,
        currentCooldown: 0,
        manaCost: 20,
        level: 1,
        useCount: 0,
        icon: '📜',
        unlocked: true
      },
      jiezhenzhen: {
        id: 'jiezhenzhen',
        name: '结界阵',
        desc: '创建防护结界，减少受到伤害',
        type: 'defense',
        duration: 5,
        cooldown: 8,
        currentCooldown: 0,
        manaCost: 35,
        level: 1,
        useCount: 0,
        icon: '🔮',
        unlocked: false,
        unlockCondition: '通关青丘山'
      },
      baizeshiyao: {
        id: 'baizeshiyao',
        name: '白泽识妖',
        desc: '显示敌人弱点，持续10秒',
        type: 'utility',
        duration: 10,
        cooldown: 15,
        currentCooldown: 0,
        manaCost: 25,
        level: 1,
        useCount: 0,
        icon: '👁️',
        unlocked: false,
        unlockCondition: '收集3种妖怪图鉴'
      },
      xingtianzhanyi: {
        id: 'xingtianzhanyi',
        name: '刑天战意',
        desc: '狂暴状态，攻速+50%，受伤+20%',
        type: 'buff',
        duration: 8,
        cooldown: 20,
        currentCooldown: 0,
        manaCost: 40,
        level: 1,
        useCount: 0,
        icon: '⚔️',
        unlocked: false,
        unlockCondition: '击败100只敌人'
      },
      yinglongxingyu: {
        id: 'yinglongxingyu',
        name: '应龙行雨',
        desc: '召唤降雨，持续造成水属性伤害',
        type: 'aoe',
        damage: 15,
        duration: 15,
        cooldown: 25,
        currentCooldown: 0,
        manaCost: 50,
        level: 1,
        useCount: 0,
        icon: '🐉',
        unlocked: false,
        unlockCondition: '通关归墟'
      },
      jingweitianhai: {
        id: 'jingweitianhai',
        name: '精卫填海',
        desc: '投掷攻击，叠加层数后爆炸',
        type: 'attack',
        damage: 20,
        stacks: 0,
        maxStacks: 5,
        cooldown: 2,
        currentCooldown: 0,
        manaCost: 15,
        level: 1,
        useCount: 0,
        icon: '🐦',
        unlocked: false,
        unlockCondition: '收集精卫羽毛'
      }
    }
    
    this.activeBuffs = []
    this.skillEffects = []
    
    this.equipmentSlots = {
      weapon: null,
      armor: null,
      accessory: null
    }
    
    this.allEquipment = {
      weapons: {
        thunderhammer: {
          id: 'thunderhammer',
          name: '雷神之锤',
          desc: '暴击率+20%，攻击+5',
          type: 'weapon',
          critRate: 0.2,
          attack: 5,
          owned: false,
          dropFrom: 'fox',
          icon: 'thunderhammer'
        },
        windbow: {
          id: 'windbow',
          name: '风神弓',
          desc: '攻击速度+30%，攻击+8',
          type: 'weapon',
          attackSpeed: 0.3,
          attack: 8,
          owned: false,
          dropFrom: 'bird',
          icon: 'windbow'
        },
        firestaff: {
          id: 'firestaff',
          name: '火神杖',
          desc: '攻击+10，火焰伤害+5',
          type: 'weapon',
          attack: 10,
          fireDamage: 5,
          owned: false,
          dropFrom: 'dragon',
          icon: 'firestaff'
        }
      },
      armors: {
        foxtail: {
          id: 'foxtail',
          name: '狐尾护符',
          desc: '防御+5，生命+20',
          type: 'armor',
          defense: 5,
          maxHp: 20,
          owned: false,
          dropFrom: 'fox',
          icon: 'foxtail'
        },
        kunlunjade: {
          id: 'kunlunjade',
          name: '昆仑玉',
          desc: '防御+8，减伤10%',
          type: 'armor',
          defense: 8,
          damageReduce: 0.1,
          owned: false,
          dropFrom: 'bird',
          icon: 'kunlunjade'
        },
        dragonscale: {
          id: 'dragonscale',
          name: '烛龙之鳞',
          desc: '防御+15，反弹15%',
          type: 'armor',
          defense: 15,
          reflect: 0.15,
          owned: false,
          dropFrom: 'dragon',
          icon: 'dragonscale'
        }
      },
      accessories: {
        speedring: {
          id: 'speedring',
          name: '疾风戒',
          desc: '移动速度+30%',
          type: 'accessory',
          speedBonus: 0.3,
          owned: false,
          dropFrom: 'fox'
        },
        critamulet: {
          id: 'critamulet',
          name: '暴击护符',
          desc: '暴击率+15%，暴击伤害+50%',
          type: 'accessory',
          critRate: 0.15,
          critDamage: 0.5,
          owned: false,
          dropFrom: 'bird'
        },
        lifesteal: {
          id: 'lifesteal',
          name: '吸血牙',
          desc: '攻击吸血10%',
          type: 'accessory',
          lifesteal: 0.1,
          owned: false,
          dropFrom: 'dragon'
        }
      }
    }
    
    this.materials = {
      jingpo: { name: '精魄', count: 0, desc: '妖怪精华，用于炼器' },
      linpian: { name: '鳞片', count: 0, desc: '龙鳞碎片，稀有材料' },
      lingyu: { name: '灵羽', count: 0, desc: '神鸟羽毛，蕴含灵力' },
      chiyanshi: { name: '赤焰石', count: 0, desc: '火焰结晶，锻造材料' }
    }
    
    this.monsterCodex = {
      fox: {
        name: '九尾狐',
        discovered: false,
        timesDefeated: 0,
        weakness: '火',
        shanhaijing: '又东三百里，曰青丘之山...',
        lore: ['其状如狐而九尾', '其音如婴儿', '能食人，食者不蛊'],
        unlockedLore: 0
      },
      bird: {
        name: '鴸鸟',
        discovered: false,
        timesDefeated: 0,
        weakness: '雷',
        shanhaijing: '又西三百里，曰柜山...',
        lore: ['其状如鸱而人手', '其音如痹', '见则其县多放士'],
        unlockedLore: 0
      },
      dragon: {
        name: '烛龙',
        discovered: false,
        timesDefeated: 0,
        weakness: '水',
        shanhaijing: '西北海之外，赤水之北...',
        lore: ['人面蛇身而赤', '其瞑乃晦，其视乃明', '是烛九阴，是谓烛龙'],
        unlockedLore: 0
      }
    }
    
    this.levels = {
      qingqiu: {
        name: '青丘山',
        monster: 'fox',
        monsterName: '九尾狐',
        background: 'qingqiu',
        unlocked: true,
        completed: false,
        shanhaijing: '又东三百里，曰青丘之山，其阳多玉，其阴多青雘。有兽焉，其状如狐而九尾，其音如婴儿，能食人，食者不蛊。',
        recommendedLevel: 1,
        waves: 3,
        currentWave: 0
      },
      kunlun: {
        name: '昆仑墟',
        monster: 'bird',
        monsterName: '鴸鸟',
        background: 'kunlun',
        unlocked: false,
        completed: false,
        shanhaijing: '又西三百里，曰柜山，有鸟焉，其状如鸱而人手，其音如痹，其名曰鴸，其名自号也，见则其县多放士。',
        recommendedLevel: 3,
        waves: 4,
        currentWave: 0
      },
      guixu: {
        name: '归墟',
        monster: 'dragon',
        monsterName: '烛龙',
        background: 'guixu',
        unlocked: false,
        completed: false,
        shanhaijing: '西北海之外，赤水之北，有章尾山。有神，人面蛇身而赤，直目正乘，其瞑乃晦，其视乃明，不食不寝不息，风雨是谒。是烛九阴，是谓烛龙。',
        recommendedLevel: 5,
        waves: 5,
        currentWave: 0
      }
    }
    
    this.secretRealm = {
      active: false,
      rooms: [],
      currentRoom: 0,
      totalRooms: 0,
      modifiers: [],
      discoveredSecrets: 0
    }
    
    this.monsters = {
      fox: {
        name: '九尾狐',
        hp: 120,
        maxHp: 120,
        attack: 10,
        speed: 90,
        width: 60,
        height: 60,
        exp: 50,
        gold: 20,
        phase: 1,
        maxPhase: 1
      },
      bird: {
        name: '鴸鸟',
        hp: 180,
        maxHp: 180,
        attack: 15,
        speed: 110,
        width: 60,
        height: 60,
        exp: 80,
        gold: 35,
        phase: 1,
        maxPhase: 2
      },
      dragon: {
        name: '烛龙',
        hp: 350,
        maxHp: 350,
        attack: 25,
        speed: 70,
        width: 85,
        height: 85,
        exp: 150,
        gold: 80,
        phase: 1,
        maxPhase: 3
      }
    }
    
    this.currentMonster = null
    this.waveMonsters = []
    this.battleState = {
      inProgress: false,
      attackCooldown: 0,
      monsterAttackCooldown: 0,
      damageTexts: [],
      victory: false,
      dropItems: [],
      comboCount: 0,
      comboTimer: 0,
      lastHitTime: 0,
      waveInProgress: false,
      currentWave: 0,
      totalWaves: 0,
      betweenWaves: false,
      waveTimer: 0
    }
    
    this.shanhaijingPopup = {
      show: false,
      text: '',
      alpha: 0,
      charIndex: 0,
      displayText: ''
    }
    
    this.joystick = {
      active: false,
      startX: 0,
      startY: 0,
      currentX: 0,
      currentY: 0,
      touchId: null
    }
    
    this.buttons = {}
    this.touchStartPos = null
    this.animTime = 0
    
    this.soundEnabled = true
    this.bgmPlaying = false
    
    this.particles = []
    this.equipmentMenuOpen = false
    this.skillMenuOpen = false
    this.codexOpen = false
    this.craftingOpen = false
    this.selectedEquipSlot = null
    
    this.floatingTexts = []
    this.screenShake = { intensity: 0, duration: 0 }
    this.hitFlash = 0
    
    this.tips = [
      '提示：连续攻击可触发连击，伤害加成！',
      '提示：靠近怪物时攻击键会亮起！',
      '提示：灵力满后可释放技能！',
      '提示：切换装备时游戏会暂停！',
      '提示：击败怪物可获得经验和金币！',
      '提示：收集材料可在炼妖鼎锻造装备！',
      '提示：探索隐藏房间发现山海经残卷！'
    ]
    this.currentTip = 0
    this.tipTimer = 0
    
    this.miniMap = {
      visible: true,
      rooms: [],
      playerPos: { x: 0, y: 0 }
    }
    
    this.tutorialSteps = [
      { type: 'move', text: '使用左侧摇杆移动角色', completed: false },
      { type: 'attack', text: '点击右侧攻击按钮攻击敌人', completed: false },
      { type: 'skill', text: '灵力满时点击技能按钮释放技能', completed: false },
      { type: 'equip', text: '点击装备按钮查看和装备物品', completed: false },
      { type: 'dash', text: '双击摇杆区域进行闪避', completed: false }
    ]
    this.tutorialIndex = 0
    this.showTutorialHint = false
    this.tutorialHintText = ''
    
    this.weaknessRevealed = false
    this.weaknessTimer = 0
    
    this.rainEffect = {
      active: false,
      duration: 0,
      damage: 0
    }
    
    this.barrierEffect = {
      active: false,
      duration: 0,
      reduction: 0
    }
    
    this.berserkEffect = {
      active: false,
      duration: 0
    }
  }
  
  playSound(name) {
    if (!this.soundEnabled) return
    try {
      const audio = new Audio(`assets/sounds/${name}.mp3`)
      audio.play().catch(e => console.log('Audio play error:', e))
    } catch (e) {
      console.log('Sound play error:', e)
    }
  }
  
  playBGM() {
    if (this.bgmPlaying) return
    try {
      if (this.bgmContext) {
        this.bgmContext.pause()
        this.bgmContext = null
      }
      this.bgmContext = new Audio('assets/sounds/bgm.mp3')
      this.bgmContext.loop = true
      this.bgmContext.volume = 0.5
      this.bgmContext.play().catch(e => console.log('BGM play error:', e))
      this.bgmPlaying = true
    } catch (e) {
      console.log('BGM play error:', e)
    }
  }
  
  stopBGM() {
    if (this.bgmContext) {
      this.bgmContext.pause()
      this.bgmContext.currentTime = 0
      this.bgmContext = null
      this.bgmPlaying = false
    }
  }
  
  update(deltaTime) {
    this.animTime += deltaTime
    
    if (this.screenShake.duration > 0) {
      this.screenShake.duration -= deltaTime
    }
    if (this.hitFlash > 0) {
      this.hitFlash -= deltaTime * 5
    }
    
    this.tipTimer += deltaTime
    if (this.tipTimer > 5) {
      this.tipTimer = 0
      this.currentTip = (this.currentTip + 1) % this.tips.length
    }
    
    this.updateParticles(deltaTime)
    this.updateFloatingTexts(deltaTime)
    this.updateSkillEffects(deltaTime)
    this.updateBuffs(deltaTime)
    
    if (this.player.dashCooldown > 0) {
      this.player.dashCooldown -= deltaTime
    }
    
    if (this.player.mp < this.player.maxMp) {
      this.player.mp = Math.min(this.player.maxMp, this.player.mp + deltaTime * 5)
    }
    
    if (this.weaknessRevealed) {
      this.weaknessTimer -= deltaTime
      if (this.weaknessTimer <= 0) {
        this.weaknessRevealed = false
      }
    }
    
    if (this.gamePaused) return
    
    switch (this.currentScene) {
      case 'start':
        break
      case 'levelSelect':
        break
      case 'battle':
        this.updateBattle(deltaTime)
        break
      case 'result':
        break
      case 'equipment':
        break
      case 'skills':
        break
      case 'codex':
        break
      case 'crafting':
        break
      case 'shanhaijing':
        this.updateShanhaijingPopup(deltaTime)
        break
      case 'tutorial':
        this.updateTutorial(deltaTime)
        break
    }
    
    this.updateDamageTexts(deltaTime)
    this.updateSkillCooldowns(deltaTime)
  }
  
  updateSkillCooldowns(deltaTime) {
    Object.values(this.allSkills).forEach(skill => {
      if (skill.currentCooldown > 0) {
        skill.currentCooldown -= deltaTime
      }
    })
  }
  
  updateBuffs(deltaTime) {
    for (let i = this.activeBuffs.length - 1; i >= 0; i--) {
      const buff = this.activeBuffs[i]
      buff.duration -= deltaTime
      if (buff.duration <= 0) {
        this.activeBuffs.splice(i, 1)
      }
    }
    
    if (this.barrierEffect.active) {
      this.barrierEffect.duration -= deltaTime
      if (this.barrierEffect.duration <= 0) {
        this.barrierEffect.active = false
      }
    }
    
    if (this.berserkEffect.active) {
      this.berserkEffect.duration -= deltaTime
      if (this.berserkEffect.duration <= 0) {
        this.berserkEffect.active = false
      }
    }
    
    if (this.rainEffect.active) {
      this.rainEffect.duration -= deltaTime
      if (this.rainEffect.duration <= 0) {
        this.rainEffect.active = false
      } else if (this.currentMonster) {
        this.currentMonster.hp -= this.rainEffect.damage * deltaTime
        if (Math.random() < 0.1) {
          this.createAttackParticles(this.currentMonster.x, this.currentMonster.y, '#74c0fc', 3)
        }
      }
    }
  }
  
  updateSkillEffects(deltaTime) {
    for (let i = this.skillEffects.length - 1; i >= 0; i--) {
      const effect = this.skillEffects[i]
      effect.life -= deltaTime
      effect.alpha = effect.life / effect.maxLife
      
      if (effect.type === 'projectile') {
        effect.x += effect.vx * deltaTime
        effect.y += effect.vy * deltaTime
      }
      
      if (effect.life <= 0) {
        this.skillEffects.splice(i, 1)
      }
    }
  }
  
  updateTutorial(deltaTime) {
    this.updateBattle(deltaTime)
    
    const currentStep = this.tutorialSteps[this.tutorialIndex]
    if (currentStep && !currentStep.completed) {
      this.showTutorialHint = true
      this.tutorialHintText = currentStep.text
    }
  }
  
  completeTutorialStep(type) {
    if (this.tutorialIndex < this.tutorialSteps.length) {
      const step = this.tutorialSteps[this.tutorialIndex]
      if (step.type === type && !step.completed) {
        step.completed = true
        this.tutorialIndex++
        this.addFloatingText(this.width / 2, this.height / 2, '教程完成!', '#4ade80', 18)
        
        if (this.tutorialIndex >= this.tutorialSteps.length) {
          this.tutorialMode = false
          this.showTutorialHint = false
          this.currentScene = 'start'
        }
      }
    }
  }
  
  updateBattle(deltaTime) {
    if (!this.battleState.inProgress) return
    
    if (this.battleState.betweenWaves) {
      this.battleState.waveTimer -= deltaTime
      if (this.battleState.waveTimer <= 0) {
        this.battleState.betweenWaves = false
        this.startNextWave()
      }
      return
    }
    
    if (this.battleState.attackCooldown > 0) {
      this.battleState.attackCooldown -= deltaTime
    }
    
    if (this.battleState.monsterAttackCooldown > 0) {
      this.battleState.monsterAttackCooldown -= deltaTime
    }
    
    if (this.battleState.comboTimer > 0) {
      this.battleState.comboTimer -= deltaTime
      if (this.battleState.comboTimer <= 0) {
        this.battleState.comboCount = 0
      }
    }
    
    if (this.player.invincible) {
      this.player.invincibleTime -= deltaTime
      if (this.player.invincibleTime <= 0) {
        this.player.invincible = false
      }
    }
    
    if (this.player.isAttacking) {
      this.player.attackFrame += deltaTime * 15
      if (this.player.attackFrame >= 4) {
        this.player.isAttacking = false
        this.player.attackFrame = 0
      }
    }
    
    if (this.player.isUsingUltimate) {
      this.player.ultimateFrame += deltaTime * 10
      this.createUltimateParticles()
      if (this.player.ultimateFrame >= 12) {
        this.executeUltimate()
        this.player.isUsingUltimate = false
        this.player.ultimateFrame = 0
      }
    }
    
    if (this.player.isDashing) {
      this.player.dashFrame += deltaTime * 15
      if (this.player.dashFrame >= 5) {
        this.player.isDashing = false
        this.player.dashFrame = 0
      }
    }
    
    if (this.joystick.active) {
      const dx = this.joystick.currentX - this.joystick.startX
      const dy = this.joystick.currentY - this.joystick.startY
      const distance = Math.sqrt(dx * dx + dy * dy)
      
      if (distance > 5) {
        const maxDistance = 50
        const normalizedDistance = Math.min(distance, maxDistance) / maxDistance
        let speed = this.getPlayerSpeed() * normalizedDistance
        
        if (this.player.isDashing) {
          speed *= 3
        }
        
        const angle = Math.atan2(dy, dx)
        this.player.x += Math.cos(angle) * speed * deltaTime
        this.player.y += Math.sin(angle) * speed * deltaTime
        
        this.player.x = Math.max(this.player.width/2, Math.min(this.width - this.player.width/2, this.player.x))
        this.player.y = Math.max(90, Math.min(this.height - 130, this.player.y))
        
        if (Math.abs(dx) > Math.abs(dy)) {
          this.player.direction = dx > 0 ? 'right' : 'left'
        } else {
          this.player.direction = dy > 0 ? 'down' : 'up'
        }
        
        this.player.walkTimer += deltaTime
        if (this.player.walkTimer > 0.1) {
          this.player.walkTimer = 0
          this.player.walkFrame = (this.player.walkFrame + 1) % 4
        }
        
        if (this.tutorialMode) {
          this.completeTutorialStep('move')
        }
      }
    }
    
    if (this.currentMonster) {
      if (this.currentMonster.state === 'hurt') {
        this.currentMonster.hurtFrame += deltaTime * 10
        if (this.currentMonster.hurtFrame >= 3) {
          this.currentMonster.state = 'idle'
          this.currentMonster.hurtFrame = 0
        }
      }
      
      if (this.currentMonster.state === 'death') {
        this.currentMonster.deathFrame += deltaTime * 8
        if (this.currentMonster.deathFrame >= 5) {
          this.onMonsterDeath()
        }
      }
      
      if (this.currentMonster.state === 'idle') {
        this.updateMonsterAI(deltaTime)
        
        this.updateBossPhase()
        
        if (this.battleState.monsterAttackCooldown <= 0) {
          const distToPlayer = this.getDistance(this.player.x, this.player.y, 
            this.currentMonster.x, this.currentMonster.y)
          if (distToPlayer < 90) {
            this.monsterAttack()
          }
        }
      }
    }
  }
  
  updateBossPhase() {
    if (!this.currentMonster) return
    
    const hpPercent = this.currentMonster.hp / this.currentMonster.maxHp
    const monster = this.monsters[this.levels[this.selectedLevel]?.monster]
    
    if (!monster) return
    
    if (hpPercent < 0.5 && this.currentMonster.phase < 2 && monster.maxPhase >= 2) {
      this.currentMonster.phase = 2
      this.addFloatingText(this.width / 2, this.height * 0.3, 'Boss进入第二阶段!', '#fbbf24', 18)
      this.addScreenShake(10, 0.3)
      this.currentMonster.attack = Math.floor(this.currentMonster.attack * 1.3)
      this.currentMonster.speed = this.currentMonster.speed * 1.2
    }
    
    if (hpPercent < 0.25 && this.currentMonster.phase < 3 && monster.maxPhase >= 3) {
      this.currentMonster.phase = 3
      this.addFloatingText(this.width / 2, this.height * 0.3, 'Boss狂暴!', '#ef4444', 20)
      this.addScreenShake(15, 0.5)
      this.currentMonster.attack = Math.floor(this.currentMonster.attack * 1.5)
      this.currentMonster.speed = this.currentMonster.speed * 1.3
    }
  }
  
  updateMonsterAI(deltaTime) {
    if (!this.currentMonster || this.currentMonster.state !== 'idle') return
    
    const monster = this.currentMonster
    const dx = this.player.x - monster.x
    const dy = this.player.y - monster.y
    const distance = Math.sqrt(dx * dx + dy * dy)
    
    if (distance > 70) {
      const speed = monster.speed * deltaTime
      monster.x += (dx / distance) * speed
      monster.y += (dy / distance) * speed
    }
  }
  
  getDistance(x1, y1, x2, y2) {
    return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2)
  }
  
  updateParticles(deltaTime) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i]
      p.x += p.vx * deltaTime
      p.y += p.vy * deltaTime
      p.vy += p.gravity * deltaTime
      p.life -= deltaTime
      p.alpha = p.life / p.maxLife
      p.rotation += p.rotationSpeed * deltaTime
      if (p.life <= 0) {
        this.particles.splice(i, 1)
      }
    }
  }
  
  updateFloatingTexts(deltaTime) {
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const ft = this.floatingTexts[i]
      ft.y -= deltaTime * 60
      ft.alpha -= deltaTime * 0.8
      if (ft.alpha <= 0) {
        this.floatingTexts.splice(i, 1)
      }
    }
  }
  
  createUltimateParticles() {
    for (let i = 0; i < 5; i++) {
      const angle = Math.random() * Math.PI * 2
      const speed = 100 + Math.random() * 150
      this.particles.push({
        x: this.player.x,
        y: this.player.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 4 + Math.random() * 8,
        color: `hsl(${30 + Math.random() * 30}, 100%, 60%)`,
        life: 0.4 + Math.random() * 0.4,
        maxLife: 0.8,
        alpha: 1,
        gravity: 50,
        rotation: 0,
        rotationSpeed: (Math.random() - 0.5) * 10
      })
    }
  }
  
  createAttackParticles(x, y, color, count = 8) {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 / count) * i + Math.random() * 0.5
      const speed = 80 + Math.random() * 100
      this.particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 3 + Math.random() * 4,
        color: color,
        life: 0.2 + Math.random() * 0.2,
        maxLife: 0.4,
        alpha: 1,
        gravity: 30,
        rotation: 0,
        rotationSpeed: 0
      })
    }
  }
  
  createDeathParticles(x, y, monsterType) {
    const colors = {
      fox: ['#ff6b6b', '#ff8787', '#ffa8a8'],
      bird: ['#74c0fc', '#a5d8ff', '#d0ebff'],
      dragon: ['#ff922b', '#ffc078', '#ffe8cc']
    }
    const particleColors = colors[monsterType] || colors.fox
    
    for (let i = 0; i < 20; i++) {
      const angle = Math.random() * Math.PI * 2
      const speed = 50 + Math.random() * 100
      this.particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 50,
        size: 4 + Math.random() * 6,
        color: particleColors[Math.floor(Math.random() * particleColors.length)],
        life: 0.5 + Math.random() * 0.5,
        maxLife: 1,
        alpha: 1,
        gravity: 100,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 15
      })
    }
  }
  
  addScreenShake(intensity, duration) {
    this.screenShake.intensity = intensity
    this.screenShake.duration = duration
  }
  
  addFloatingText(x, y, text, color, size = 14) {
    this.floatingTexts.push({
      x: x,
      y: y,
      text: text,
      color: color,
      size: size,
      alpha: 1
    })
  }
  
  updateShanhaijingPopup(deltaTime) {
    if (!this.shanhaijingPopup.show) return
    
    if (this.shanhaijingPopup.alpha < 1) {
      this.shanhaijingPopup.alpha += deltaTime * 2
      if (this.shanhaijingPopup.alpha > 1) this.shanhaijingPopup.alpha = 1
    }
    
    if (this.shanhaijingPopup.charIndex < this.shanhaijingPopup.text.length) {
      this.shanhaijingPopup.charIndex += deltaTime * 20
      const idx = Math.floor(this.shanhaijingPopup.charIndex)
      this.shanhaijingPopup.displayText = this.shanhaijingPopup.text.substring(0, idx)
    }
  }
  
  updateDamageTexts(deltaTime) {
    for (let i = this.battleState.damageTexts.length - 1; i >= 0; i--) {
      const text = this.battleState.damageTexts[i]
      text.y -= deltaTime * 100
      text.alpha -= deltaTime * 1.5
      if (text.alpha <= 0) {
        this.battleState.damageTexts.splice(i, 1)
      }
    }
  }
  
  render() {
    this.ctx.save()
    
    if (this.screenShake.duration > 0) {
      const shakeX = (Math.random() - 0.5) * this.screenShake.intensity
      const shakeY = (Math.random() - 0.5) * this.screenShake.intensity
      this.ctx.translate(shakeX, shakeY)
    }
    
    this.ctx.clearRect(-10, -10, this.width + 20, this.height + 20)
    
    switch (this.currentScene) {
      case 'start':
        this.renderStartScene()
        break
      case 'levelSelect':
        this.renderLevelSelectScene()
        break
      case 'battle':
        this.renderBattleScene()
        break
      case 'result':
        this.renderResultScene()
        break
      case 'equipment':
        this.renderEquipmentScene()
        break
      case 'skills':
        this.renderSkillsScene()
        break
      case 'codex':
        this.renderCodexScene()
        break
      case 'crafting':
        this.renderCraftingScene()
        break
      case 'shanhaijing':
        this.renderShanhaijingScene()
        break
      case 'tutorial':
        this.renderTutorialScene()
        break
    }
    
    this.ctx.restore()
  }
  
  renderStartScene() {
    const gradient = this.ctx.createLinearGradient(0, 0, 0, this.height)
    gradient.addColorStop(0, '#1a1a2e')
    gradient.addColorStop(0.5, '#16213e')
    gradient.addColorStop(1, '#0f3460')
    this.ctx.fillStyle = gradient
    this.ctx.fillRect(0, 0, this.width, this.height)
    
    this.renderAnimatedBackground()
    
    const titleY = this.height * 0.18 + Math.sin(this.animTime * 2) * 5
    this.ctx.fillStyle = '#e94560'
    this.ctx.font = 'bold 36px Arial'
    this.ctx.textAlign = 'center'
    this.ctx.shadowColor = '#e94560'
    this.ctx.shadowBlur = 20
    this.ctx.fillText('山海奇遇记', this.width / 2, titleY)
    this.ctx.shadowBlur = 0
    
    this.ctx.fillStyle = '#94a3b8'
    this.ctx.font = '14px Arial'
    this.ctx.fillText('探索山海经的奇幻世界', this.width / 2, titleY + 30)
    
    this.ctx.fillStyle = '#fbbf24'
    this.ctx.font = '12px Arial'
    this.ctx.fillText(`Lv.${this.player.level} | 金币: ${this.player.gold}`, this.width / 2, titleY + 55)
    
    const startY = this.height * 0.35
    const btnWidth = this.width * 0.7
    const btnHeight = 48
    const btnX = (this.width - btnWidth) / 2
    const gap = 12
    
    this.buttons.start = { x: btnX, y: startY, width: btnWidth, height: btnHeight }
    this.drawStyledButton('⚔️ 开始冒险', btnX, startY, btnWidth, btnHeight, '#e94560', '#ff6b6b')
    
    this.buttons.secretRealm = { x: btnX, y: startY + btnHeight + gap, width: btnWidth, height: btnHeight }
    this.drawStyledButton('🌀 山海秘境', btnX, startY + btnHeight + gap, btnWidth, btnHeight, '#8b5cf6', '#a78bfa')
    
    this.buttons.equipment = { x: btnX, y: startY + (btnHeight + gap) * 2, width: btnWidth, height: btnHeight }
    this.drawStyledButton('🎒 装备管理', btnX, startY + (btnHeight + gap) * 2, btnWidth, btnHeight, '#0f3460', '#1e3a5f')
    
    this.buttons.skills = { x: btnX, y: startY + (btnHeight + gap) * 3, width: btnWidth, height: btnHeight }
    this.drawStyledButton('✨ 巫祝技能', btnX, startY + (btnHeight + gap) * 3, btnWidth, btnHeight, '#0f3460', '#1e3a5f')
    
    this.buttons.codex = { x: btnX, y: startY + (btnHeight + gap) * 4, width: btnWidth, height: btnHeight }
    this.drawStyledButton('📖 妖怪图鉴', btnX, startY + (btnHeight + gap) * 4, btnWidth, btnHeight, '#0f3460', '#1e3a5f')
    
    this.buttons.crafting = { x: btnX, y: startY + (btnHeight + gap) * 5, width: btnWidth, height: btnHeight }
    this.drawStyledButton('🔥 炼妖鼎', btnX, startY + (btnHeight + gap) * 5, btnWidth, btnHeight, '#0f3460', '#1e3a5f')
    
    this.ctx.fillStyle = '#64748b'
    this.ctx.font = '11px Arial'
    this.ctx.fillText(this.tips[this.currentTip], this.width / 2, this.height * 0.92)
    
    this.ctx.fillStyle = '#475569'
    this.ctx.font = '10px Arial'
    this.ctx.fillText('v2.0.0 - 山海秘境版', this.width / 2, this.height * 0.97)
  }
  
  renderAnimatedBackground() {
    const particleCount = 3
    for (let i = 0; i < particleCount; i++) {
      const x = (this.animTime * 20 + i * this.width / particleCount) % this.width
      const y = this.height * 0.3 + Math.sin(this.animTime + i) * 50
      this.ctx.fillStyle = 'rgba(233, 69, 96, 0.1)'
      this.ctx.beginPath()
      this.ctx.arc(x, y, 30 + Math.sin(this.animTime * 2 + i) * 10, 0, Math.PI * 2)
      this.ctx.fill()
    }
  }
  
  renderLevelSelectScene() {
    const gradient = this.ctx.createLinearGradient(0, 0, 0, this.height)
    gradient.addColorStop(0, '#16213e')
    gradient.addColorStop(1, '#1a1a2e')
    this.ctx.fillStyle = gradient
    this.ctx.fillRect(0, 0, this.width, this.height)
    
    this.ctx.fillStyle = '#e94560'
    this.ctx.font = 'bold 24px Arial'
    this.ctx.textAlign = 'center'
    this.ctx.fillText('选择关卡', this.width / 2, 45)
    
    this.ctx.fillStyle = '#94a3b8'
    this.ctx.font = '11px Arial'
    this.ctx.fillText(`等级: ${this.player.level} | 金币: ${this.player.gold} | 精魄: ${this.materials.jingpo.count}`, this.width / 2, 65)
    
    const levelKeys = ['qingqiu', 'kunlun', 'guixu']
    const startY = 85
    const cardHeight = 105
    const cardWidth = this.width * 0.9
    const cardX = (this.width - cardWidth) / 2
    
    levelKeys.forEach((key, index) => {
      const level = this.levels[key]
      const y = startY + index * (cardHeight + 8)
      
      this.buttons[`level_${key}`] = { x: cardX, y, width: cardWidth, height: cardHeight }
      
      const isRecommended = this.player.level >= level.recommendedLevel - 1
      const bgColor = level.unlocked ? 
        (level.completed ? '#1e4620' : (isRecommended ? '#0f3460' : '#4a3520')) : 
        '#2a2a2a'
      
      this.ctx.fillStyle = bgColor
      this.roundRect(cardX, y, cardWidth, cardHeight, 10)
      
      if (level.unlocked && !level.completed) {
        this.ctx.strokeStyle = isRecommended ? '#3b82f6' : '#f59e0b'
        this.ctx.lineWidth = 2
        this.ctx.stroke()
      }
      
      this.ctx.fillStyle = level.unlocked ? '#ffffff' : '#555555'
      this.ctx.font = 'bold 18px Arial'
      this.ctx.textAlign = 'left'
      this.ctx.fillText(level.name, cardX + 12, y + 26)
      
      this.ctx.font = '12px Arial'
      this.ctx.fillStyle = level.unlocked ? '#94a3b8' : '#444444'
      this.ctx.fillText(`怪物: ${level.monsterName}`, cardX + 12, y + 46)
      this.ctx.fillText(`推荐等级: ${level.recommendedLevel} | 波次: ${level.waves}`, cardX + 12, y + 62)
      
      const statusText = level.completed ? '✓ 已通关' : 
        (!level.unlocked ? '🔒 未解锁' : (isRecommended ? '⚔️ 挑战' : '⚠️ 困难'))
      const statusColor = level.completed ? '#4ade80' : 
        (!level.unlocked ? '#6b7280' : (isRecommended ? '#3b82f6' : '#f59e0b'))
      
      this.ctx.fillStyle = statusColor
      this.ctx.font = 'bold 12px Arial'
      this.ctx.fillText(statusText, cardX + 12, y + 85)
    })
    
    const backY = this.height - 55
    this.buttons.back = { x: cardX, y: backY, width: cardWidth, height: 38 }
    this.drawStyledButton('返回', cardX, backY, cardWidth, 38, '#475569', '#64748b')
  }
  
  renderBattleScene() {
    const bgKey = this.levels[this.selectedLevel]?.background || 'qingqiu'
    const bgImg = this.assets.images[bgKey]
    
    if (bgImg) {
      this.ctx.drawImage(bgImg, 0, 0, this.width, this.height)
    } else {
      this.ctx.fillStyle = '#1a1a2e'
      this.ctx.fillRect(0, 0, this.width, this.height)
    }
    
    if (this.rainEffect.active) {
      this.ctx.fillStyle = 'rgba(100, 150, 255, 0.1)'
      this.ctx.fillRect(0, 0, this.width, this.height)
      
      for (let i = 0; i < 20; i++) {
        const x = Math.random() * this.width
        const y = (this.animTime * 200 + i * 30) % this.height
        this.ctx.strokeStyle = 'rgba(150, 200, 255, 0.3)'
        this.ctx.beginPath()
        this.ctx.moveTo(x, y)
        this.ctx.lineTo(x - 5, y + 15)
        this.ctx.stroke()
      }
    }
    
    if (this.hitFlash > 0) {
      this.ctx.fillStyle = `rgba(255, 255, 255, ${this.hitFlash * 0.3})`
      this.ctx.fillRect(0, 0, this.width, this.height)
    }
    
    this.renderParticles()
    this.renderSkillEffects()
    this.renderMonster()
    this.renderPlayer()
    this.renderBattleUI()
    this.renderJoystick()
    this.renderDamageTexts()
    this.renderFloatingTexts()
    
    if (this.equipmentMenuOpen) {
      this.renderEquipmentMenu()
    }
    
    if (this.skillMenuOpen) {
      this.renderSkillMenu()
    }
    
    if (this.gamePaused && !this.equipmentMenuOpen && !this.skillMenuOpen) {
      this.renderPauseOverlay()
    }
    
    if (this.battleState.betweenWaves) {
      this.renderWaveTransition()
    }
  }
  
  renderSkillEffects() {
    this.skillEffects.forEach(effect => {
      this.ctx.globalAlpha = effect.alpha
      
      if (effect.type === 'projectile') {
        this.ctx.fillStyle = effect.color
        this.ctx.beginPath()
        this.ctx.arc(effect.x, effect.y, effect.size, 0, Math.PI * 2)
        this.ctx.fill()
        
        this.ctx.strokeStyle = effect.color
        this.ctx.lineWidth = 2
        this.ctx.beginPath()
        this.ctx.arc(effect.x, effect.y, effect.size + 5, 0, Math.PI * 2)
        this.ctx.stroke()
      } else if (effect.type === 'barrier') {
        this.ctx.strokeStyle = '#3b82f6'
        this.ctx.lineWidth = 3
        this.ctx.beginPath()
        this.ctx.arc(this.player.x, this.player.y, 50 + Math.sin(this.animTime * 5) * 5, 0, Math.PI * 2)
        this.ctx.stroke()
        
        this.ctx.fillStyle = 'rgba(59, 130, 246, 0.1)'
        this.ctx.fill()
      }
      
      this.ctx.globalAlpha = 1
    })
    
    if (this.barrierEffect.active) {
      this.ctx.strokeStyle = '#3b82f6'
      this.ctx.lineWidth = 3
      this.ctx.globalAlpha = 0.5 + Math.sin(this.animTime * 5) * 0.2
      this.ctx.beginPath()
      this.ctx.arc(this.player.x, this.player.y, 50, 0, Math.PI * 2)
      this.ctx.stroke()
      this.ctx.globalAlpha = 1
    }
  }
  
  renderWaveTransition() {
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.5)'
    this.ctx.fillRect(0, this.height * 0.35, this.width, 80)
    
    this.ctx.fillStyle = '#fbbf24'
    this.ctx.font = 'bold 24px Arial'
    this.ctx.textAlign = 'center'
    this.ctx.fillText(`波次 ${this.battleState.currentWave} / ${this.battleState.totalWaves}`, this.width / 2, this.height * 0.4)
    
    this.ctx.fillStyle = '#ffffff'
    this.ctx.font = '14px Arial'
    this.ctx.fillText('准备下一波...', this.width / 2, this.height * 0.45)
  }
  
  renderParticles() {
    this.particles.forEach(p => {
      this.ctx.save()
      this.ctx.globalAlpha = p.alpha
      this.ctx.translate(p.x, p.y)
      this.ctx.rotate(p.rotation)
      this.ctx.fillStyle = p.color
      this.ctx.beginPath()
      this.ctx.arc(0, 0, p.size, 0, Math.PI * 2)
      this.ctx.fill()
      this.ctx.restore()
    })
  }
  
  renderMonster() {
    if (!this.currentMonster) return
    
    const monster = this.currentMonster
    const monsterType = monster.name === '九尾狐' ? 'fox' : 
                       monster.name === '鴸鸟' ? 'bird' : 'dragon'
    
    let imgToDraw = null
    let alpha = 1
    
    if (monster.state === 'hurt') {
      alpha = 0.6 + Math.sin(this.animTime * 25) * 0.3
      const hurtFrame = Math.floor(monster.hurtFrame)
      imgToDraw = this.assets.images[`${monsterType}_hurt_${Math.min(hurtFrame, 2)}`]
    } else if (monster.state === 'death') {
      alpha = 1 - (monster.deathFrame / 5)
      const deathFrame = Math.floor(monster.deathFrame)
      imgToDraw = this.assets.images[`${monsterType}_death_${Math.min(deathFrame, 4)}`]
    }
    
    if (!imgToDraw) {
      imgToDraw = this.assets.images[monsterType]
    }
    
    this.ctx.globalAlpha = alpha
    
    if (imgToDraw) {
      this.ctx.drawImage(imgToDraw, monster.x - monster.width/2, monster.y - monster.height/2, 
        monster.width, monster.height)
    } else {
      this.ctx.fillStyle = '#e94560'
      this.ctx.beginPath()
      this.ctx.arc(monster.x, monster.y, monster.width/2, 0, Math.PI * 2)
      this.ctx.fill()
      
      this.ctx.fillStyle = '#ffffff'
      this.ctx.font = '12px Arial'
      this.ctx.textAlign = 'center'
      this.ctx.fillText(monster.name, monster.x, monster.y + 4)
    }
    
    this.ctx.globalAlpha = 1
    
    if (monster.phase > 1) {
      this.ctx.fillStyle = '#fbbf24'
      this.ctx.font = 'bold 12px Arial'
      this.ctx.textAlign = 'center'
      this.ctx.fillText(`阶段 ${monster.phase}`, monster.x, monster.y - monster.height/2 - 10)
    }
    
    if (this.weaknessRevealed) {
      const codex = this.monsterCodex[monsterType]
      if (codex) {
        this.ctx.fillStyle = '#4ade80'
        this.ctx.font = '11px Arial'
        this.ctx.fillText(`弱点: ${codex.weakness}`, monster.x, monster.y + monster.height/2 + 15)
      }
    }
  }
  
  renderPlayer() {
    const playerImg = this.assets.images[`player_${this.player.direction}`] || 
                      this.assets.images.player
    
    if (this.player.invincible && Math.floor(this.animTime * 12) % 2 === 0) {
      this.ctx.globalAlpha = 0.4
    }
    
    const bobOffset = this.joystick.active ? Math.sin(this.animTime * 15) * 2 : 0
    
    if (this.player.isDashing) {
      this.ctx.globalAlpha = 0.5
      for (let i = 1; i <= 3; i++) {
        const trailAlpha = 0.3 - i * 0.08
        this.ctx.globalAlpha = trailAlpha
        if (playerImg) {
          this.ctx.drawImage(playerImg, 
            this.player.x - this.player.width/2 - i * 10, 
            this.player.y - this.player.height/2 + bobOffset,
            this.player.width, this.player.height)
        }
      }
      this.ctx.globalAlpha = this.player.invincible ? 0.4 : 1
    }
    
    if (playerImg) {
      this.ctx.drawImage(playerImg, 
        this.player.x - this.player.width/2, 
        this.player.y - this.player.height/2 + bobOffset,
        this.player.width, this.player.height)
    } else {
      this.ctx.fillStyle = this.berserkEffect.active ? '#ef4444' : '#4ade80'
      this.ctx.beginPath()
      this.ctx.arc(this.player.x, this.player.y + bobOffset, this.player.width/2, 0, Math.PI * 2)
      this.ctx.fill()
    }
    
    this.ctx.globalAlpha = 1
    
    if (this.player.isAttacking) {
      const progress = this.player.attackFrame / 4
      this.ctx.strokeStyle = '#fbbf24'
      this.ctx.lineWidth = 3
      this.ctx.globalAlpha = 1 - progress
      const attackRadius = 30 + progress * 50
      this.ctx.beginPath()
      this.ctx.arc(this.player.x, this.player.y, attackRadius, 0, Math.PI * 2)
      this.ctx.stroke()
      this.ctx.globalAlpha = 1
    }
    
    if (this.player.isUsingUltimate) {
      const progress = this.player.ultimateFrame / 12
      const radius = 20 + progress * 180
      
      const gradient = this.ctx.createRadialGradient(
        this.player.x, this.player.y, 0,
        this.player.x, this.player.y, radius
      )
      gradient.addColorStop(0, 'rgba(255, 107, 53, 0.5)')
      gradient.addColorStop(0.5, 'rgba(255, 159, 64, 0.3)')
      gradient.addColorStop(1, 'rgba(255, 200, 87, 0)')
      
      this.ctx.fillStyle = gradient
      this.ctx.beginPath()
      this.ctx.arc(this.player.x, this.player.y, radius, 0, Math.PI * 2)
      this.ctx.fill()
      
      this.ctx.strokeStyle = '#ff6b35'
      this.ctx.lineWidth = 3
      this.ctx.beginPath()
      this.ctx.arc(this.player.x, this.player.y, radius, 0, Math.PI * 2)
      this.ctx.stroke()
    }
    
    if (this.berserkEffect.active) {
      this.ctx.strokeStyle = '#ef4444'
      this.ctx.lineWidth = 2
      this.ctx.globalAlpha = 0.5 + Math.sin(this.animTime * 10) * 0.3
      this.ctx.beginPath()
      this.ctx.arc(this.player.x, this.player.y, this.player.width/2 + 10, 0, Math.PI * 2)
      this.ctx.stroke()
      this.ctx.globalAlpha = 1
    }
  }
  
  renderBattleUI() {
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.85)'
    this.roundRect(0, 0, this.width, 85, 0)
    
    this.ctx.fillStyle = '#ffffff'
    this.ctx.font = 'bold 12px Arial'
    this.ctx.textAlign = 'left'
    this.ctx.fillText(`HP`, 10, 18)
    
    const hpBarWidth = 120
    const hpBarHeight = 12
    const hpPercent = this.player.hp / this.player.maxHp
    
    this.ctx.fillStyle = '#1f2937'
    this.roundRect(30, 6, hpBarWidth, hpBarHeight, 3)
    
    const hpGradient = this.ctx.createLinearGradient(30, 0, 30 + hpBarWidth, 0)
    if (hpPercent > 0.5) {
      hpGradient.addColorStop(0, '#22c55e')
      hpGradient.addColorStop(1, '#16a34a')
    } else if (hpPercent > 0.25) {
      hpGradient.addColorStop(0, '#f59e0b')
      hpGradient.addColorStop(1, '#d97706')
    } else {
      hpGradient.addColorStop(0, '#ef4444')
      hpGradient.addColorStop(1, '#dc2626')
    }
    this.ctx.fillStyle = hpGradient
    this.roundRect(30, 6, hpBarWidth * hpPercent, hpBarHeight, 3)
    
    this.ctx.fillStyle = '#ffffff'
    this.ctx.font = '9px Arial'
    this.ctx.textAlign = 'center'
    this.ctx.fillText(`${this.player.hp}/${this.player.maxHp}`, 30 + hpBarWidth/2, 15)
    
    this.ctx.textAlign = 'left'
    this.ctx.fillStyle = '#3b82f6'
    this.ctx.font = 'bold 12px Arial'
    this.ctx.fillText(`MP`, 10, 38)
    
    const mpPercent = this.player.mp / this.player.maxMp
    this.ctx.fillStyle = '#1f2937'
    this.roundRect(30, 26, hpBarWidth, 8, 3)
    
    const mpGradient = this.ctx.createLinearGradient(30, 0, 30 + hpBarWidth, 0)
    mpGradient.addColorStop(0, '#3b82f6')
    mpGradient.addColorStop(1, '#2563eb')
    this.ctx.fillStyle = mpGradient
    this.roundRect(30, 26, hpBarWidth * mpPercent, 8, 3)
    
    this.ctx.fillStyle = '#94a3b8'
    this.ctx.font = '10px Arial'
    this.ctx.fillText(`Lv.${this.player.level} | 💰${this.player.gold}`, 10, 55)
    
    const expPercent = this.player.exp / this.player.expToLevel
    this.ctx.fillStyle = '#1f2937'
    this.roundRect(10, 60, this.width * 0.3, 5, 2)
    this.ctx.fillStyle = '#8b5cf6'
    this.roundRect(10, 60, this.width * 0.3 * expPercent, 5, 2)
    
    if (this.currentMonster) {
      this.ctx.textAlign = 'right'
      this.ctx.fillStyle = '#ffffff'
      this.ctx.font = 'bold 13px Arial'
      this.ctx.fillText(this.currentMonster.name, this.width - 10, 18)
      
      const mHpPercent = this.currentMonster.hp / this.currentMonster.maxHp
      this.ctx.fillStyle = '#1f2937'
      this.roundRect(this.width - 130, 24, hpBarWidth, 10, 3)
      
      const mHpGradient = this.ctx.createLinearGradient(this.width - 130, 0, this.width - 10, 0)
      mHpGradient.addColorStop(0, '#e94560')
      mHpGradient.addColorStop(1, '#dc2626')
      this.ctx.fillStyle = mHpGradient
      this.roundRect(this.width - 130, 24, hpBarWidth * mHpPercent, 10, 3)
      
      this.ctx.fillStyle = '#94a3b8'
      this.ctx.font = '9px Arial'
      this.ctx.fillText(`${this.currentMonster.hp}/${this.currentMonster.maxHp}`, this.width - 10, 50)
      
      if (this.battleState.totalWaves > 1) {
        this.ctx.fillStyle = '#fbbf24'
        this.ctx.font = 'bold 11px Arial'
        this.ctx.fillText(`波次 ${this.battleState.currentWave}/${this.battleState.totalWaves}`, this.width - 10, 70)
      }
    }
    
    if (this.battleState.comboCount > 1) {
      this.ctx.fillStyle = '#fbbf24'
      this.ctx.font = 'bold 14px Arial'
      this.ctx.textAlign = 'center'
      this.ctx.fillText(`${this.battleState.comboCount} 连击!`, this.width / 2, 45)
    }
    
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.85)'
    this.roundRect(0, this.height - 115, this.width, 115, 0)
    
    const btnSize = 55
    const btnY = this.height - 85
    
    const distToMonster = this.currentMonster ? 
      this.getDistance(this.player.x, this.player.y, this.currentMonster.x, this.currentMonster.y) : 999
    const canAttack = distToMonster < 120 && this.battleState.attackCooldown <= 0
    
    this.buttons.attack = { x: this.width - 150, y: btnY, width: btnSize, height: btnSize }
    const attackColor = canAttack ? '#e94560' : '#4a4a4a'
    this.drawRoundButton('攻击', this.width - 150, btnY, btnSize, btnSize, attackColor, canAttack)
    
    const canUltimate = this.player.mp >= this.player.maxMp
    this.buttons.ultimate = { x: this.width - 85, y: btnY, width: btnSize, height: btnSize }
    const ultColor = canUltimate ? '#fbbf24' : '#4a4a4a'
    this.drawRoundButton('大招', this.width - 85, btnY, btnSize, btnSize, ultColor, canUltimate)
    
    const skill1 = this.skills.slot1
    if (skill1) {
      const skillData = this.allSkills[skill1]
      const canSkill = skillData && this.player.mp >= skillData.manaCost && skillData.currentCooldown <= 0
      this.buttons.skill1 = { x: this.width - 220, y: btnY, width: btnSize - 10, height: btnSize - 10 }
      const skillColor = canSkill ? '#8b5cf6' : '#4a4a4a'
      this.drawRoundButton(skillData.icon || '技', this.width - 220, btnY, btnSize - 10, btnSize - 10, skillColor, canSkill)
      
      if (skillData && skillData.currentCooldown > 0) {
        this.ctx.fillStyle = '#ffffff'
        this.ctx.font = 'bold 10px Arial'
        this.ctx.textAlign = 'center'
        this.ctx.fillText(Math.ceil(skillData.currentCooldown), this.width - 220 + (btnSize - 10)/2, btnY + (btnSize - 10)/2 + 4)
      }
    }
    
    this.buttons.equipMenu = { x: 15, y: btnY, width: 45, height: btnSize }
    this.drawRoundButton('装', 15, btnY, 45, btnSize, '#0f3460', true)
    
    this.buttons.skillMenu = { x: 65, y: btnY, width: 45, height: btnSize }
    this.drawRoundButton('技', 65, btnY, 45, btnSize, '#8b5cf6', true)
    
    const dashReady = this.player.dashCooldown <= 0
    this.buttons.dash = { x: 115, y: btnY, width: 45, height: btnSize }
    this.drawRoundButton('闪', 115, btnY, 45, btnSize, dashReady ? '#3b82f6' : '#4a4a4a', dashReady)
    
    this.ctx.fillStyle = '#64748b'
    this.ctx.font = '9px Arial'
    this.ctx.textAlign = 'center'
    this.ctx.fillText(`ATK:${this.getPlayerAttack()} DEF:${this.getPlayerDefense()}`, this.width/2, this.height - 15)
  }
  
  renderJoystick() {
    const joystickX = 90
    const joystickY = this.height - 160
    const outerRadius = 45
    const innerRadius = 20
    
    const gradient = this.ctx.createRadialGradient(joystickX, joystickY, 0, joystickX, joystickY, outerRadius)
    gradient.addColorStop(0, 'rgba(60, 60, 80, 0.7)')
    gradient.addColorStop(1, 'rgba(40, 40, 60, 0.5)')
    this.ctx.fillStyle = gradient
    this.ctx.beginPath()
    this.ctx.arc(joystickX, joystickY, outerRadius, 0, Math.PI * 2)
    this.ctx.fill()
    
    this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)'
    this.ctx.lineWidth = 3
    this.ctx.stroke()
    
    this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)'
    this.ctx.beginPath()
    this.ctx.arc(joystickX, joystickY, outerRadius * 0.6, 0, Math.PI * 2)
    this.ctx.stroke()
    
    let knobX = joystickX
    let knobY = joystickY
    
    if (this.joystick.active) {
      const dx = this.joystick.currentX - this.joystick.startX
      const dy = this.joystick.currentY - this.joystick.startY
      const distance = Math.sqrt(dx * dx + dy * dy)
      const maxDist = outerRadius - innerRadius
      
      if (distance > maxDist) {
        knobX = joystickX + (dx / distance) * maxDist
        knobY = joystickY + (dy / distance) * maxDist
      } else {
        knobX = joystickX + dx
        knobY = joystickY + dy
      }
    }
    
    const knobGradient = this.ctx.createRadialGradient(knobX, knobY, 0, knobX, knobY, innerRadius)
    knobGradient.addColorStop(0, 'rgba(255, 255, 255, 0.6)')
    knobGradient.addColorStop(1, 'rgba(255, 255, 255, 0.25)')
    this.ctx.fillStyle = knobGradient
    this.ctx.beginPath()
    this.ctx.arc(knobX, knobY, innerRadius, 0, Math.PI * 2)
    this.ctx.fill()
    
    this.joystick.baseX = joystickX
    this.joystick.baseY = joystickY
  }
  
  renderEquipmentMenu() {
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.92)'
    this.ctx.fillRect(0, 0, this.width, this.height)
    
    const menuWidth = this.width * 0.92
    const menuHeight = this.height * 0.88
    const menuX = (this.width - menuWidth) / 2
    const menuY = (this.height - menuHeight) / 2
    
    this.ctx.fillStyle = '#1e293b'
    this.ctx.strokeStyle = '#3b82f6'
    this.ctx.lineWidth = 2
    this.roundRect(menuX, menuY, menuWidth, menuHeight, 12, true)
    
    this.ctx.fillStyle = '#3b82f6'
    this.ctx.font = 'bold 18px Arial'
    this.ctx.textAlign = 'center'
    this.ctx.fillText('装备选择', this.width / 2, menuY + 28)
    
    this.ctx.fillStyle = '#94a3b8'
    this.ctx.font = '10px Arial'
    this.ctx.fillText('游戏已暂停', this.width / 2, menuY + 45)
    
    this.ctx.fillStyle = '#ffffff'
    this.ctx.font = '10px Arial'
    this.ctx.fillText(
      `ATK:${this.getPlayerAttack()} | DEF:${this.getPlayerDefense()} | SPD:${Math.floor(this.getPlayerSpeed())} | CRIT:${Math.floor(this.getPlayerCritRate() * 100)}%`,
      this.width / 2, menuY + 62
    )
    
    let currentY = menuY + 80
    const slotWidth = menuWidth - 20
    const slotHeight = 42
    const slotX = menuX + 10
    
    const slots = [
      { key: 'weapon', name: '⚔️ 武器', items: this.allEquipment.weapons },
      { key: 'armor', name: '🛡️ 护甲', items: this.allEquipment.armors },
      { key: 'accessory', name: '💎 饰品', items: this.allEquipment.accessories }
    ]
    
    slots.forEach(slot => {
      this.ctx.fillStyle = '#fbbf24'
      this.ctx.font = 'bold 11px Arial'
      this.ctx.textAlign = 'left'
      this.ctx.fillText(slot.name, slotX, currentY + 10)
      currentY += 18
      
      Object.values(slot.items).forEach(item => {
        const isEquipped = this.equipmentSlots[slot.key]?.id === item.id
        const btnKey = `equip_${item.id}`
        this.buttons[btnKey] = { x: slotX, y: currentY, width: slotWidth, height: slotHeight - 3 }
        
        const bgColor = item.owned ? (isEquipped ? '#1e4620' : '#1e3a5f') : '#2a2a2a'
        this.ctx.fillStyle = bgColor
        this.roundRect(slotX, currentY, slotWidth, slotHeight - 3, 5)
        
        if (item.owned && isEquipped) {
          this.ctx.strokeStyle = '#4ade80'
          this.ctx.lineWidth = 1
          this.ctx.stroke()
        }
        
        this.ctx.fillStyle = item.owned ? '#ffffff' : '#555555'
        this.ctx.font = 'bold 10px Arial'
        this.ctx.fillText(item.name, slotX + 6, currentY + 15)
        
        this.ctx.font = '9px Arial'
        this.ctx.fillStyle = item.owned ? '#94a3b8' : '#444444'
        this.ctx.fillText(item.desc, slotX + 6, currentY + 28)
        
        if (item.owned) {
          this.ctx.fillStyle = isEquipped ? '#4ade80' : '#3b82f6'
          this.ctx.textAlign = 'right'
          this.ctx.font = 'bold 9px Arial'
          this.ctx.fillText(isEquipped ? '已装备' : '装备', slotX + slotWidth - 6, currentY + 22)
          this.ctx.textAlign = 'left'
        }
        
        currentY += slotHeight
      })
      
      currentY += 6
    })
    
    const closeY = menuY + menuHeight - 42
    this.buttons.closeEquipMenu = { x: slotX, y: closeY, width: slotWidth, height: 35 }
    this.drawStyledButton('关闭 (游戏继续)', slotX, closeY, slotWidth, 35, '#475569', '#64748b')
  }
  
  renderSkillMenu() {
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.92)'
    this.ctx.fillRect(0, 0, this.width, this.height)
    
    const menuWidth = this.width * 0.92
    const menuHeight = this.height * 0.88
    const menuX = (this.width - menuWidth) / 2
    const menuY = (this.height - menuHeight) / 2
    
    this.ctx.fillStyle = '#1e293b'
    this.ctx.strokeStyle = '#8b5cf6'
    this.ctx.lineWidth = 2
    this.roundRect(menuX, menuY, menuWidth, menuHeight, 12, true)
    
    this.ctx.fillStyle = '#8b5cf6'
    this.ctx.font = 'bold 18px Arial'
    this.ctx.textAlign = 'center'
    this.ctx.fillText('巫祝技能', this.width / 2, menuY + 28)
    
    this.ctx.fillStyle = '#94a3b8'
    this.ctx.font = '10px Arial'
    this.ctx.fillText('游戏已暂停', this.width / 2, menuY + 45)
    
    let currentY = menuY + 65
    const slotWidth = menuWidth - 20
    const skillHeight = 55
    const slotX = menuX + 10
    
    this.ctx.fillStyle = '#fbbf24'
    this.ctx.font = 'bold 11px Arial'
    this.ctx.textAlign = 'left'
    this.ctx.fillText('技能槽位', slotX, currentY + 10)
    currentY += 20
    
    const slotNames = ['slot1', 'slot2', 'slot3']
    slotNames.forEach((slotName, index) => {
      const equipped = this.skills[slotName]
      const skill = equipped ? this.allSkills[equipped] : null
      
      this.buttons[`skillSlot_${slotName}`] = { x: slotX, y: currentY, width: slotWidth, height: 35 }
      
      this.ctx.fillStyle = '#1e3a5f'
      this.roundRect(slotX, currentY, slotWidth, 35, 5)
      
      if (skill) {
        this.ctx.fillStyle = '#ffffff'
        this.ctx.font = 'bold 11px Arial'
        this.ctx.fillText(`${skill.icon} ${skill.name}`, slotX + 8, currentY + 15)
        this.ctx.font = '9px Arial'
        this.ctx.fillStyle = '#94a3b8'
        this.ctx.fillText(skill.desc, slotX + 8, currentY + 28)
      } else {
        this.ctx.fillStyle = '#64748b'
        this.ctx.font = '11px Arial'
        this.ctx.fillText(`槽位 ${index + 1} - 空`, slotX + 8, currentY + 22)
      }
      
      currentY += 42
    })
    
    currentY += 10
    this.ctx.fillStyle = '#fbbf24'
    this.ctx.font = 'bold 11px Arial'
    this.ctx.fillText('可用技能', slotX, currentY + 10)
    currentY += 20
    
    Object.values(this.allSkills).forEach(skill => {
      if (!skill.unlocked) return
      
      const btnKey = `selectSkill_${skill.id}`
      this.buttons[btnKey] = { x: slotX, y: currentY, width: slotWidth, height: skillHeight - 8 }
      
      const isEquipped = Object.values(this.skills).includes(skill.id)
      const bgColor = isEquipped ? '#1e4620' : '#1e3a5f'
      this.ctx.fillStyle = bgColor
      this.roundRect(slotX, currentY, slotWidth, skillHeight - 8, 5)
      
      this.ctx.fillStyle = '#ffffff'
      this.ctx.font = 'bold 11px Arial'
      this.ctx.fillText(`${skill.icon} ${skill.name} Lv.${skill.level}`, slotX + 6, currentY + 15)
      
      this.ctx.font = '9px Arial'
      this.ctx.fillStyle = '#94a3b8'
      this.ctx.fillText(skill.desc, slotX + 6, currentY + 28)
      this.ctx.fillText(`消耗: ${skill.manaCost}MP | 冷却: ${skill.cooldown}秒`, slotX + 6, currentY + 40)
      
      if (!isEquipped) {
        this.ctx.fillStyle = '#3b82f6'
        this.ctx.textAlign = 'right'
        this.ctx.font = 'bold 9px Arial'
        this.ctx.fillText('装备', slotX + slotWidth - 6, currentY + 28)
        this.ctx.textAlign = 'left'
      }
      
      currentY += skillHeight
    })
    
    const closeY = menuY + menuHeight - 42
    this.buttons.closeSkillMenu = { x: slotX, y: closeY, width: slotWidth, height: 35 }
    this.drawStyledButton('关闭', slotX, closeY, slotWidth, 35, '#475569', '#64748b')
  }
  
  renderPauseOverlay() {
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)'
    this.ctx.fillRect(0, 0, this.width, this.height)
    
    this.ctx.fillStyle = '#ffffff'
    this.ctx.font = 'bold 22px Arial'
    this.ctx.textAlign = 'center'
    this.ctx.fillText('游戏暂停', this.width / 2, this.height / 2)
    
    this.ctx.fillStyle = '#94a3b8'
    this.ctx.font = '13px Arial'
    this.ctx.fillText('点击继续', this.width / 2, this.height / 2 + 28)
  }
  
  renderDamageTexts() {
    this.battleState.damageTexts.forEach(text => {
      this.ctx.globalAlpha = text.alpha
      this.ctx.fillStyle = text.color
      this.ctx.font = `bold ${text.size}px Arial`
      this.ctx.textAlign = 'center'
      this.ctx.shadowColor = 'rgba(0, 0, 0, 0.5)'
      this.ctx.shadowBlur = 3
      this.ctx.fillText(text.text, text.x, text.y)
      this.ctx.shadowBlur = 0
    })
    this.ctx.globalAlpha = 1
  }
  
  renderFloatingTexts() {
    this.floatingTexts.forEach(ft => {
      this.ctx.globalAlpha = ft.alpha
      this.ctx.fillStyle = ft.color
      this.ctx.font = `bold ${ft.size}px Arial`
      this.ctx.textAlign = 'center'
      this.ctx.fillText(ft.text, ft.x, ft.y)
    })
    this.ctx.globalAlpha = 1
  }
  
  renderResultScene() {
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.92)'
    this.ctx.fillRect(0, 0, this.width, this.height)
    
    const titleColor = this.battleState.victory ? '#4ade80' : '#ef4444'
    const titleText = this.battleState.victory ? '🎉 战斗胜利!' : '💀 战斗失败'
    
    this.ctx.fillStyle = titleColor
    this.ctx.font = 'bold 30px Arial'
    this.ctx.textAlign = 'center'
    this.ctx.fillText(titleText, this.width/2, this.height * 0.18)
    
    if (this.battleState.victory) {
      const monster = this.monsters[this.levels[this.selectedLevel].monster]
      
      this.ctx.fillStyle = '#fbbf24'
      this.ctx.font = '15px Arial'
      this.ctx.fillText('获得奖励', this.width/2, this.height * 0.28)
      
      this.ctx.fillStyle = '#ffffff'
      this.ctx.font = '13px Arial'
      this.ctx.fillText(`经验: +${monster.exp}`, this.width/2, this.height * 0.34)
      this.ctx.fillText(`金币: +${monster.gold}`, this.width/2, this.height * 0.39)
      
      this.ctx.fillStyle = '#94a3b8'
      this.ctx.fillText(`精魄: +1`, this.width/2, this.height * 0.44)
      
      if (this.battleState.dropItems.length > 0) {
        this.ctx.fillStyle = '#4ade80'
        this.ctx.font = '13px Arial'
        this.ctx.fillText('获得装备:', this.width/2, this.height * 0.5)
        
        this.battleState.dropItems.forEach((item, index) => {
          this.ctx.fillStyle = '#ffffff'
          this.ctx.font = 'bold 12px Arial'
          this.ctx.fillText(item.name, this.width/2, this.height * 0.55 + index * 22)
        })
      }
    }
    
    const btnWidth = this.width * 0.6
    const btnHeight = 42
    const btnX = (this.width - btnWidth) / 2
    
    this.buttons.continue = { x: btnX, y: this.height * 0.65, width: btnWidth, height: btnHeight }
    this.drawStyledButton('继续', btnX, this.height * 0.65, btnWidth, btnHeight, '#e94560', '#ff6b6b')
    
    if (this.battleState.victory) {
      this.buttons.toShanhaijing = { x: btnX, y: this.height * 0.75, width: btnWidth, height: btnHeight }
      this.drawStyledButton('查看山海经', btnX, this.height * 0.75, btnWidth, btnHeight, '#0f3460', '#1e3a5f')
    }
  }
  
  renderEquipmentScene() {
    const gradient = this.ctx.createLinearGradient(0, 0, 0, this.height)
    gradient.addColorStop(0, '#1a1a2e')
    gradient.addColorStop(1, '#16213e')
    this.ctx.fillStyle = gradient
    this.ctx.fillRect(0, 0, this.width, this.height)
    
    this.ctx.fillStyle = '#e94560'
    this.ctx.font = 'bold 22px Arial'
    this.ctx.textAlign = 'center'
    this.ctx.fillText('装备管理', this.width/2, 38)
    
    this.ctx.fillStyle = '#94a3b8'
    this.ctx.font = '11px Arial'
    this.ctx.fillText(
      `ATK:${this.getPlayerAttack()} | DEF:${this.getPlayerDefense()} | SPD:${Math.floor(this.getPlayerSpeed())} | CRIT:${Math.floor(this.getPlayerCritRate() * 100)}%`,
      this.width/2, 58
    )
    
    let currentY = 80
    const itemHeight = 48
    const itemWidth = this.width * 0.92
    const itemX = (this.width - itemWidth) / 2
    
    const categories = [
      { key: 'weapons', name: '⚔️ 武器', items: this.allEquipment.weapons },
      { key: 'armors', name: '🛡️ 护甲', items: this.allEquipment.armors },
      { key: 'accessories', name: '💎 饰品', items: this.allEquipment.accessories }
    ]
    
    categories.forEach(cat => {
      this.ctx.fillStyle = '#fbbf24'
      this.ctx.font = 'bold 12px Arial'
      this.ctx.textAlign = 'left'
      this.ctx.fillText(cat.name, itemX, currentY)
      currentY += 18
      
      Object.values(cat.items).forEach(item => {
        const isEquipped = this.equipmentSlots[item.type]?.id === item.id
        
        this.buttons[`equip_${item.id}`] = { x: itemX, y: currentY, width: itemWidth, height: itemHeight - 5 }
        
        const bgColor = item.owned ? (isEquipped ? '#1e4620' : '#0f3460') : '#2a2a2a'
        this.ctx.fillStyle = bgColor
        this.roundRect(itemX, currentY, itemWidth, itemHeight - 5, 5)
        
        this.ctx.fillStyle = item.owned ? '#ffffff' : '#555555'
        this.ctx.font = 'bold 11px Arial'
        this.ctx.fillText(item.name, itemX + 8, currentY + 16)
        
        this.ctx.font = '9px Arial'
        this.ctx.fillStyle = item.owned ? '#94a3b8' : '#444444'
        this.ctx.fillText(item.desc, itemX + 8, currentY + 30)
        
        if (item.owned) {
          this.ctx.fillStyle = isEquipped ? '#4ade80' : '#3b82f6'
          this.ctx.textAlign = 'right'
          this.ctx.font = 'bold 10px Arial'
          this.ctx.fillText(isEquipped ? '已装备' : '装备', itemX + itemWidth - 8, currentY + 23)
          this.ctx.textAlign = 'left'
        }
        
        currentY += itemHeight
      })
      
      currentY += 6
    })
    
    const backY = this.height - 50
    this.buttons.back = { x: itemX, y: backY, width: itemWidth, height: 36 }
    this.drawStyledButton('返回', itemX, backY, itemWidth, 36, '#475569', '#64748b')
  }
  
  renderSkillsScene() {
    const gradient = this.ctx.createLinearGradient(0, 0, 0, this.height)
    gradient.addColorStop(0, '#1a1a2e')
    gradient.addColorStop(1, '#16213e')
    this.ctx.fillStyle = gradient
    this.ctx.fillRect(0, 0, this.width, this.height)
    
    this.ctx.fillStyle = '#8b5cf6'
    this.ctx.font = 'bold 22px Arial'
    this.ctx.textAlign = 'center'
    this.ctx.fillText('巫祝技能', this.width/2, 38)
    
    let currentY = 65
    const skillHeight = 60
    const itemWidth = this.width * 0.92
    const itemX = (this.width - itemWidth) / 2
    
    this.ctx.fillStyle = '#fbbf24'
    this.ctx.font = 'bold 12px Arial'
    this.ctx.textAlign = 'left'
    this.ctx.fillText('已装备技能', itemX, currentY)
    currentY += 20
    
    const slotNames = ['slot1', 'slot2', 'slot3']
    slotNames.forEach((slotName, index) => {
      const skillId = this.skills[slotName]
      const skill = skillId ? this.allSkills[skillId] : null
      
      this.buttons[`equipSlot_${slotName}`] = { x: itemX, y: currentY, width: itemWidth, height: 38 }
      
      this.ctx.fillStyle = '#1e3a5f'
      this.roundRect(itemX, currentY, itemWidth, 38, 5)
      
      if (skill) {
        this.ctx.fillStyle = '#ffffff'
        this.ctx.font = 'bold 11px Arial'
        this.ctx.fillText(`${skill.icon} ${skill.name} Lv.${skill.level}`, itemX + 8, currentY + 16)
        this.ctx.font = '9px Arial'
        this.ctx.fillStyle = '#94a3b8'
        this.ctx.fillText(skill.desc, itemX + 8, currentY + 30)
      } else {
        this.ctx.fillStyle = '#64748b'
        this.ctx.font = '11px Arial'
        this.ctx.fillText(`槽位 ${index + 1} - 空 (点击选择)`, itemX + 8, currentY + 24)
      }
      
      currentY += 45
    })
    
    currentY += 10
    this.ctx.fillStyle = '#fbbf24'
    this.ctx.font = 'bold 12px Arial'
    this.ctx.fillText('可用技能', itemX, currentY)
    currentY += 18
    
    Object.values(this.allSkills).forEach(skill => {
      this.buttons[`skill_${skill.id}`] = { x: itemX, y: currentY, width: itemWidth, height: skillHeight - 5 }
      
      const bgColor = skill.unlocked ? '#1e3a5f' : '#2a2a2a'
      this.ctx.fillStyle = bgColor
      this.roundRect(itemX, currentY, itemWidth, skillHeight - 5, 5)
      
      this.ctx.fillStyle = skill.unlocked ? '#ffffff' : '#555555'
      this.ctx.font = 'bold 11px Arial'
      this.ctx.fillText(`${skill.icon} ${skill.name}`, itemX + 8, currentY + 16)
      
      if (skill.unlocked) {
        this.ctx.font = '9px Arial'
        this.ctx.fillStyle = '#94a3b8'
        this.ctx.fillText(skill.desc, itemX + 8, currentY + 30)
        this.ctx.fillText(`消耗: ${skill.manaCost}MP | 冷却: ${skill.cooldown}秒 | Lv.${skill.level}`, itemX + 8, currentY + 44)
      } else {
        this.ctx.font = '9px Arial'
        this.ctx.fillStyle = '#6b7280'
        this.ctx.fillText(`解锁条件: ${skill.unlockCondition}`, itemX + 8, currentY + 30)
      }
      
      currentY += skillHeight
    })
    
    const backY = this.height - 50
    this.buttons.back = { x: itemX, y: backY, width: itemWidth, height: 36 }
    this.drawStyledButton('返回', itemX, backY, itemWidth, 36, '#475569', '#64748b')
  }
  
  renderCodexScene() {
    const gradient = this.ctx.createLinearGradient(0, 0, 0, this.height)
    gradient.addColorStop(0, '#1a1a2e')
    gradient.addColorStop(1, '#16213e')
    this.ctx.fillStyle = gradient
    this.ctx.fillRect(0, 0, this.width, this.height)
    
    this.ctx.fillStyle = '#4ade80'
    this.ctx.font = 'bold 22px Arial'
    this.ctx.textAlign = 'center'
    this.ctx.fillText('妖怪图鉴', this.width/2, 38)
    
    let currentY = 70
    const cardHeight = 140
    const itemWidth = this.width * 0.92
    const itemX = (this.width - itemWidth) / 2
    
    Object.entries(this.monsterCodex).forEach(([key, monster]) => {
      this.ctx.fillStyle = monster.discovered ? '#1e3a5f' : '#2a2a2a'
      this.roundRect(itemX, currentY, itemWidth, cardHeight, 8)
      
      if (monster.discovered) {
        this.ctx.fillStyle = '#ffffff'
        this.ctx.font = 'bold 16px Arial'
        this.ctx.textAlign = 'left'
        this.ctx.fillText(monster.name, itemX + 12, currentY + 25)
        
        this.ctx.font = '11px Arial'
        this.ctx.fillStyle = '#94a3b8'
        this.ctx.fillText(`击败次数: ${monster.timesDefeated}`, itemX + 12, currentY + 45)
        this.ctx.fillText(`弱点: ${monster.weakness}`, itemX + 12, currentY + 62)
        
        this.ctx.fillStyle = '#fbbf24'
        this.ctx.font = 'bold 10px Arial'
        this.ctx.fillText('山海经记载:', itemX + 12, currentY + 82)
        
        this.ctx.fillStyle = '#94a3b8'
        this.ctx.font = '9px Arial'
        const lore = monster.lore.slice(0, monster.unlockedLore + 1)
        lore.forEach((line, i) => {
          this.ctx.fillText(line, itemX + 12, currentY + 98 + i * 14)
        })
      } else {
        this.ctx.fillStyle = '#6b7280'
        this.ctx.font = 'bold 16px Arial'
        this.ctx.textAlign = 'center'
        this.ctx.fillText('???', this.width/2, currentY + 75)
      }
      
      currentY += cardHeight + 10
    })
    
    const backY = this.height - 50
    this.buttons.back = { x: itemX, y: backY, width: itemWidth, height: 36 }
    this.drawStyledButton('返回', itemX, backY, itemWidth, 36, '#475569', '#64748b')
  }
  
  renderCraftingScene() {
    const gradient = this.ctx.createLinearGradient(0, 0, 0, this.height)
    gradient.addColorStop(0, '#1a1a2e')
    gradient.addColorStop(1, '#16213e')
    this.ctx.fillStyle = gradient
    this.ctx.fillRect(0, 0, this.width, this.height)
    
    this.ctx.fillStyle = '#f97316'
    this.ctx.font = 'bold 22px Arial'
    this.ctx.textAlign = 'center'
    this.ctx.fillText('炼妖鼎', this.width/2, 38)
    
    this.ctx.fillStyle = '#94a3b8'
    this.ctx.font = '11px Arial'
    this.ctx.fillText(`精魄: ${this.materials.jingpo.count} | 鳞片: ${this.materials.linpian.count} | 灵羽: ${this.materials.lingyu.count}`, this.width/2, 58)
    
    let currentY = 85
    const recipeHeight = 65
    const itemWidth = this.width * 0.92
    const itemX = (this.width - itemWidth) / 2
    
    const recipes = [
      { name: '焚天杖', desc: '攻击+15，火焰伤害+10', cost: { jingpo: 10, chiyanshi: 5 }, result: 'firestaff' },
      { name: '龙鳞甲', desc: '防御+20，反弹20%', cost: { jingpo: 15, linpian: 8 }, result: 'dragonscale' },
      { name: '风神翼', desc: '速度+50%', cost: { jingpo: 8, lingyu: 6 }, result: 'speedring' }
    ]
    
    recipes.forEach((recipe, index) => {
      this.buttons[`craft_${index}`] = { x: itemX, y: currentY, width: itemWidth, height: recipeHeight - 5 }
      
      const canCraft = Object.entries(recipe.cost).every(([mat, count]) => 
        (this.materials[mat]?.count || 0) >= count
      )
      
      this.ctx.fillStyle = canCraft ? '#1e3a5f' : '#2a2a2a'
      this.roundRect(itemX, currentY, itemWidth, recipeHeight - 5, 5)
      
      this.ctx.fillStyle = canCraft ? '#ffffff' : '#555555'
      this.ctx.font = 'bold 12px Arial'
      this.ctx.textAlign = 'left'
      this.ctx.fillText(recipe.name, itemX + 10, currentY + 18)
      
      this.ctx.font = '10px Arial'
      this.ctx.fillStyle = canCraft ? '#94a3b8' : '#444444'
      this.ctx.fillText(recipe.desc, itemX + 10, currentY + 34)
      
      const costText = Object.entries(recipe.cost).map(([mat, count]) => 
        `${this.materials[mat]?.name || mat}: ${count}`
      ).join(' | ')
      this.ctx.fillText(`消耗: ${costText}`, itemX + 10, currentY + 50)
      
      if (canCraft) {
        this.ctx.fillStyle = '#4ade80'
        this.ctx.textAlign = 'right'
        this.ctx.font = 'bold 10px Arial'
        this.ctx.fillText('锻造', itemX + itemWidth - 10, currentY + 35)
        this.ctx.textAlign = 'left'
      }
      
      currentY += recipeHeight
    })
    
    const backY = this.height - 50
    this.buttons.back = { x: itemX, y: backY, width: itemWidth, height: 36 }
    this.drawStyledButton('返回', itemX, backY, itemWidth, 36, '#475569', '#64748b')
  }
  
  renderShanhaijingScene() {
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.95)'
    this.ctx.fillRect(0, 0, this.width, this.height)
    
    const padding = 18
    const boxWidth = this.width - padding * 2
    const boxHeight = this.height * 0.7
    const boxX = padding
    const boxY = (this.height - boxHeight) / 2
    
    this.ctx.fillStyle = '#1e293b'
    this.ctx.strokeStyle = '#e94560'
    this.ctx.lineWidth = 2
    this.roundRect(boxX, boxY, boxWidth, boxHeight, 10, true)
    
    this.ctx.fillStyle = '#e94560'
    this.ctx.font = 'bold 16px Arial'
    this.ctx.textAlign = 'center'
    this.ctx.fillText('《山海经》原文', this.width/2, boxY + 30)
    
    this.ctx.fillStyle = '#ffffff'
    this.ctx.font = '13px Arial'
    this.ctx.textAlign = 'left'
    
    const text = this.shanhaijingPopup.displayText || this.shanhaijingPopup.text
    this.wrapText(text, boxX + 12, boxY + 55, boxWidth - 24, 22)
    
    const btnY = boxY + boxHeight - 40
    const btnWidth = 90
    const btnX = (this.width - btnWidth) / 2
    this.buttons.closePopup = { x: btnX, y: btnY, width: btnWidth, height: 32 }
    this.drawStyledButton('关闭', btnX, btnY, btnWidth, 32, '#e94560', '#ff6b6b')
  }
  
  renderTutorialScene() {
    this.renderBattleScene()
    
    if (this.showTutorialHint) {
      this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)'
      this.ctx.fillRect(0, this.height * 0.45, this.width, 50)
      
      this.ctx.fillStyle = '#fbbf24'
      this.ctx.font = 'bold 14px Arial'
      this.ctx.textAlign = 'center'
      this.ctx.fillText(this.tutorialHintText, this.width / 2, this.height * 0.45 + 30)
    }
  }
  
  drawStyledButton(text, x, y, width, height, color1, color2) {
    const gradient = this.ctx.createLinearGradient(x, y, x, y + height)
    gradient.addColorStop(0, color2)
    gradient.addColorStop(1, color1)
    this.ctx.fillStyle = gradient
    this.roundRect(x, y, width, height, 6)
    
    this.ctx.fillStyle = '#ffffff'
    this.ctx.font = 'bold 13px Arial'
    this.ctx.textAlign = 'center'
    this.ctx.textBaseline = 'middle'
    this.ctx.fillText(text, x + width/2, y + height/2)
    this.ctx.textBaseline = 'alphabetic'
  }
  
  drawRoundButton(text, x, y, width, height, color, enabled = true) {
    const gradient = this.ctx.createRadialGradient(
      x + width/2, y + height/2, 0,
      x + width/2, y + height/2, width/2
    )
    
    if (enabled) {
      gradient.addColorStop(0, this.lightenColor(color, 20))
      gradient.addColorStop(1, color)
    } else {
      gradient.addColorStop(0, '#5a5a5a')
      gradient.addColorStop(1, '#3a3a3a')
    }
    
    this.ctx.fillStyle = gradient
    this.ctx.beginPath()
    this.ctx.arc(x + width/2, y + height/2, width/2, 0, Math.PI * 2)
    this.ctx.fill()
    
    if (enabled) {
      this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)'
      this.ctx.lineWidth = 2
      this.ctx.stroke()
    }
    
    this.ctx.fillStyle = enabled ? '#ffffff' : '#888888'
    this.ctx.font = 'bold 12px Arial'
    this.ctx.textAlign = 'center'
    this.ctx.textBaseline = 'middle'
    this.ctx.fillText(text, x + width/2, y + height/2)
    this.ctx.textBaseline = 'alphabetic'
  }
  
  lightenColor(color, percent) {
    const num = parseInt(color.replace('#', ''), 16)
    const amt = Math.round(2.55 * percent)
    const R = (num >> 16) + amt
    const G = (num >> 8 & 0x00FF) + amt
    const B = (num & 0x0000FF) + amt
    return '#' + (0x1000000 + 
      (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 + 
      (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 + 
      (B < 255 ? B < 1 ? 0 : B : 255)
    ).toString(16).slice(1)
  }
  
  roundRect(x, y, width, height, radius, stroke = false) {
    this.ctx.beginPath()
    this.ctx.moveTo(x + radius, y)
    this.ctx.lineTo(x + width - radius, y)
    this.ctx.quadraticCurveTo(x + width, y, x + width, y + radius)
    this.ctx.lineTo(x + width, y + height - radius)
    this.ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height)
    this.ctx.lineTo(x + radius, y + height)
    this.ctx.quadraticCurveTo(x, y + height, x, y + height - radius)
    this.ctx.lineTo(x, y + radius)
    this.ctx.quadraticCurveTo(x, y, x + radius, y)
    this.ctx.closePath()
    this.ctx.fill()
    if (stroke) {
      this.ctx.stroke()
    }
  }
  
  wrapText(text, x, y, maxWidth, lineHeight) {
    const chars = text.split('')
    let line = ''
    let currentY = y
    
    for (let i = 0; i < chars.length; i++) {
      const testLine = line + chars[i]
      const metrics = this.ctx.measureText(testLine)
      
      if (metrics.width > maxWidth && i > 0) {
        this.ctx.fillText(line, x, currentY)
        line = chars[i]
        currentY += lineHeight
      } else {
        line = testLine
      }
    }
    this.ctx.fillText(line, x, currentY)
  }
  
  handleTouch(x, y) {
    this.touchStartPos = { x, y }
    
    if (this.currentScene === 'battle') {
      if (this.equipmentMenuOpen) {
        this.handleEquipmentMenuTouch(x, y)
        return
      }
      if (this.skillMenuOpen) {
        this.handleSkillMenuTouch(x, y)
        return
      }
    }
    
    if (this.gamePaused && this.currentScene === 'battle') {
      this.gamePaused = false
      return
    }
    
    switch (this.currentScene) {
      case 'start':
        this.handleStartTouch(x, y)
        break
      case 'levelSelect':
        this.handleLevelSelectTouch(x, y)
        break
      case 'battle':
        this.handleBattleTouch(x, y)
        break
      case 'result':
        this.handleResultTouch(x, y)
        break
      case 'equipment':
        this.handleEquipmentTouch(x, y)
        break
      case 'skills':
        this.handleSkillsTouch(x, y)
        break
      case 'codex':
        this.handleCodexTouch(x, y)
        break
      case 'crafting':
        this.handleCraftingTouch(x, y)
        break
      case 'shanhaijing':
        this.handleShanhaijingTouch(x, y)
        break
      case 'tutorial':
        this.handleTutorialTouch(x, y)
        break
    }
  }
  
  handleTouchEnd(x, y) {
    if (this.currentScene === 'battle' || this.currentScene === 'tutorial') {
      this.joystick.active = false
      this.joystick.touchId = null
    }
    this.touchStartPos = null
  }
  
  handleTouchMove(x, y) {
    if ((this.currentScene === 'battle' || this.currentScene === 'tutorial') && 
        this.joystick.active && !this.gamePaused) {
      this.joystick.currentX = x
      this.joystick.currentY = y
    }
  }
  
  handleStartTouch(x, y) {
    const btnWidth = this.width * 0.7
    const btnHeight = 48
    const btnX = (this.width - btnWidth) / 2
    const startY = this.height * 0.35
    const gap = 12
    
    if (this.isInButton(x, y, this.buttons.start)) {
      this.currentScene = 'levelSelect'
      this.playSound('charge')
    } else if (this.isInButton(x, y, this.buttons.secretRealm)) {
      this.startSecretRealm()
      this.playSound('charge')
    } else if (this.isInButton(x, y, this.buttons.equipment)) {
      this.currentScene = 'equipment'
      this.playSound('charge')
    } else if (this.isInButton(x, y, this.buttons.skills)) {
      this.currentScene = 'skills'
      this.playSound('charge')
    } else if (this.isInButton(x, y, this.buttons.codex)) {
      this.currentScene = 'codex'
      this.playSound('charge')
    } else if (this.isInButton(x, y, this.buttons.crafting)) {
      this.currentScene = 'crafting'
      this.playSound('charge')
    }
  }
  
  handleLevelSelectTouch(x, y) {
    const levelKeys = ['qingqiu', 'kunlun', 'guixu']
    
    levelKeys.forEach(key => {
      if (this.isInButton(x, y, this.buttons[`level_${key}`])) {
        const level = this.levels[key]
        if (level.unlocked && !level.completed) {
          this.startBattle(key)
        } else if (!level.unlocked) {
          this.addFloatingText(this.width/2, this.height/2, '请先通关前置关卡!', '#f59e0b', 16)
        }
      }
    })
    
    if (this.isInButton(x, y, this.buttons.back)) {
      this.currentScene = 'start'
      this.playSound('charge')
    }
  }
  
  handleBattleTouch(x, y) {
    if (this.isInButton(x, y, this.buttons.attack)) {
      this.playerAttack()
    } else if (this.isInButton(x, y, this.buttons.ultimate)) {
      this.useUltimate()
    } else if (this.isInButton(x, y, this.buttons.skill1)) {
      this.useSkill('slot1')
    } else if (this.isInButton(x, y, this.buttons.equipMenu)) {
      this.equipmentMenuOpen = !this.equipmentMenuOpen
      this.gamePaused = this.equipmentMenuOpen
      this.playSound('charge')
    } else if (this.isInButton(x, y, this.buttons.skillMenu)) {
      this.skillMenuOpen = !this.skillMenuOpen
      this.gamePaused = this.skillMenuOpen
      this.playSound('charge')
    } else if (this.isInButton(x, y, this.buttons.dash)) {
      this.playerDash()
    } else if (x < this.width / 2 && y > this.height - 260 && !this.equipmentMenuOpen && !this.skillMenuOpen) {
      this.joystick.active = true
      this.joystick.startX = x
      this.joystick.startY = y
      this.joystick.currentX = x
      this.joystick.currentY = y
    }
  }
  
  handleEquipmentMenuTouch(x, y) {
    if (this.isInButton(x, y, this.buttons.closeEquipMenu)) {
      this.equipmentMenuOpen = false
      this.gamePaused = false
      this.playSound('charge')
      return
    }
    
    const categories = ['weapons', 'armors', 'accessories']
    categories.forEach(cat => {
      Object.values(this.allEquipment[cat]).forEach(item => {
        if (this.isInButton(x, y, this.buttons[`equip_${item.id}`])) {
          if (item.owned) {
            this.equipItem(item)
          }
        }
      })
    })
  }
  
  handleSkillMenuTouch(x, y) {
    if (this.isInButton(x, y, this.buttons.closeSkillMenu)) {
      this.skillMenuOpen = false
      this.gamePaused = false
      this.playSound('charge')
      return
    }
    
    Object.keys(this.allSkills).forEach(skillId => {
      if (this.isInButton(x, y, this.buttons[`selectSkill_${skillId}`])) {
        const skill = this.allSkills[skillId]
        if (skill && skill.unlocked) {
          const emptySlot = ['slot1', 'slot2', 'slot3'].find(s => !this.skills[s])
          if (emptySlot) {
            this.skills[emptySlot] = skillId
            this.playSound('charge')
          }
        }
      }
    })
  }
  
  handleResultTouch(x, y) {
    if (this.isInButton(x, y, this.buttons.continue)) {
      this.currentScene = 'levelSelect'
      this.playSound('charge')
    } else if (this.isInButton(x, y, this.buttons.toShanhaijing) && this.battleState.victory) {
      this.showShanhaijingPopup()
    }
  }
  
  handleEquipmentTouch(x, y) {
    const categories = ['weapons', 'armors', 'accessories']
    categories.forEach(cat => {
      Object.values(this.allEquipment[cat]).forEach(item => {
        if (this.isInButton(x, y, this.buttons[`equip_${item.id}`])) {
          if (item.owned) {
            this.equipItem(item)
          }
        }
      })
    })
    
    if (this.isInButton(x, y, this.buttons.back)) {
      this.currentScene = 'start'
      this.playSound('charge')
    }
  }
  
  handleSkillsTouch(x, y) {
    Object.keys(this.allSkills).forEach(skillId => {
      if (this.isInButton(x, y, this.buttons[`skill_${skillId}`])) {
        const skill = this.allSkills[skillId]
        if (skill && skill.unlocked) {
          const emptySlot = ['slot1', 'slot2', 'slot3'].find(s => !this.skills[s])
          if (emptySlot) {
            this.skills[emptySlot] = skillId
            this.playSound('charge')
          }
        }
      }
    })
    
    if (this.isInButton(x, y, this.buttons.back)) {
      this.currentScene = 'start'
      this.playSound('charge')
    }
  }
  
  handleCodexTouch(x, y) {
    if (this.isInButton(x, y, this.buttons.back)) {
      this.currentScene = 'start'
      this.playSound('charge')
    }
  }
  
  handleCraftingTouch(x, y) {
    const recipes = [
      { name: '焚天杖', cost: { jingpo: 10, chiyanshi: 5 }, result: 'firestaff' },
      { name: '龙鳞甲', cost: { jingpo: 15, linpian: 8 }, result: 'dragonscale' },
      { name: '风神翼', cost: { jingpo: 8, lingyu: 6 }, result: 'speedring' }
    ]
    
    recipes.forEach((recipe, index) => {
      if (this.isInButton(x, y, this.buttons[`craft_${index}`])) {
        const canCraft = Object.entries(recipe.cost).every(([mat, count]) => 
          (this.materials[mat]?.count || 0) >= count
        )
        
        if (canCraft) {
          Object.entries(recipe.cost).forEach(([mat, count]) => {
            this.materials[mat].count -= count
          })
          
          const allItems = { ...this.allEquipment.weapons, ...this.allEquipment.armors, ...this.allEquipment.accessories }
          if (allItems[recipe.result]) {
            allItems[recipe.result].owned = true
          }
          
          this.addFloatingText(this.width/2, this.height/2, `锻造成功: ${recipe.name}!`, '#4ade80', 16)
          this.playSound('victory')
        }
      }
    })
    
    if (this.isInButton(x, y, this.buttons.back)) {
      this.currentScene = 'start'
      this.playSound('charge')
    }
  }
  
  handleShanhaijingTouch(x, y) {
    if (this.isInButton(x, y, this.buttons.closePopup)) {
      this.shanhaijingPopup.show = false
      this.currentScene = 'levelSelect'
    }
  }
  
  handleTutorialTouch(x, y) {
    this.handleBattleTouch(x, y)
  }
  
  isInButton(x, y, btn) {
    if (!btn) return false
    return x >= btn.x && x <= btn.x + btn.width && y >= btn.y && y <= btn.y + btn.height
  }
  
  equipItem(item) {
    this.equipmentSlots[item.type] = item
    this.playSound('charge')
    
    if (item.maxHp) {
      const hpRatio = this.player.hp / this.player.maxHp
      this.player.maxHp = 100 + item.maxHp
      this.player.hp = Math.floor(this.player.maxHp * hpRatio)
    }
    
    this.addFloatingText(this.width/2, this.height/2, `已装备 ${item.name}`, '#4ade80', 14)
  }
  
  startBattle(levelKey) {
    this.selectedLevel = levelKey
    const level = this.levels[levelKey]
    const monsterData = this.monsters[level.monster]
    
    this.player.x = this.width / 2
    this.player.y = this.height * 0.65
    this.player.hp = this.player.maxHp
    this.player.mp = 50
    this.player.invincible = false
    
    this.currentMonster = {
      ...monsterData,
      hp: monsterData.maxHp,
      x: this.width / 2,
      y: this.height * 0.3,
      state: 'idle',
      hurtFrame: 0,
      deathFrame: 0,
      phase: 1
    }
    
    this.battleState = {
      inProgress: true,
      attackCooldown: 0,
      monsterAttackCooldown: 2.5,
      damageTexts: [],
      victory: false,
      dropItems: [],
      comboCount: 0,
      comboTimer: 0,
      lastHitTime: 0,
      waveInProgress: true,
      currentWave: 1,
      totalWaves: level.waves || 1,
      betweenWaves: false,
      waveTimer: 0
    }
    
    this.equipmentMenuOpen = false
    this.skillMenuOpen = false
    this.gamePaused = false
    this.particles = []
    this.floatingTexts = []
    this.skillEffects = []
    this.activeBuffs = []
    this.currentScene = 'battle'
    this.playSound('charge')
    this.playBGM()
    
    const codex = this.monsterCodex[level.monster]
    if (codex && !codex.discovered) {
      codex.discovered = true
    }
  }
  
  startNextWave() {
    this.battleState.currentWave++
    this.battleState.waveInProgress = true
    
    const level = this.levels[this.selectedLevel]
    const monsterData = this.monsters[level.monster]
    
    const hpMultiplier = 1 + (this.battleState.currentWave - 1) * 0.3
    
    this.currentMonster = {
      ...monsterData,
      hp: Math.floor(monsterData.maxHp * hpMultiplier),
      maxHp: Math.floor(monsterData.maxHp * hpMultiplier),
      x: this.width / 2,
      y: this.height * 0.3,
      state: 'idle',
      hurtFrame: 0,
      deathFrame: 0,
      phase: 1
    }
    
    this.addFloatingText(this.width/2, this.height * 0.4, `波次 ${this.battleState.currentWave}`, '#fbbf24', 18)
  }
  
  startSecretRealm() {
    this.secretRealm.active = true
    this.secretRealm.totalRooms = 5 + Math.floor(Math.random() * 4)
    this.secretRealm.currentRoom = 0
    this.secretRealm.modifiers = []
    
    const modifiers = [
      { name: '九尾乱舞', effect: '敌人闪避+30%', enemyDodge: 0.3 },
      { name: '烛龙睁眼', effect: '敌人攻击+20%', enemyAttack: 0.2 },
      { name: '灵气充沛', effect: 'MP恢复+50%', mpRegen: 0.5 },
      { name: '脆弱诅咒', effect: '玩家防御-20%', playerDefense: -0.2 }
    ]
    
    if (Math.random() < 0.5) {
      this.secretRealm.modifiers.push(modifiers[Math.floor(Math.random() * modifiers.length)])
    }
    
    this.addFloatingText(this.width/2, this.height/2, '进入山海秘境!', '#8b5cf6', 20)
    
    this.startBattle('qingqiu')
  }
  
  playerAttack() {
    if (!this.battleState.inProgress || this.battleState.attackCooldown > 0) return
    if (!this.currentMonster || this.currentMonster.state !== 'idle') return
    if (this.player.isUsingUltimate || this.gamePaused) return
    
    const distToMonster = this.getDistance(this.player.x, this.player.y,
      this.currentMonster.x, this.currentMonster.y)
    
    if (distToMonster > 120) return
    
    this.player.isAttacking = true
    this.player.attackFrame = 0
    
    if (this.tutorialMode) {
      this.completeTutorialStep('attack')
    }
    
    const now = Date.now()
    if (now - this.battleState.lastHitTime < 1500) {
      this.battleState.comboCount++
      this.battleState.comboTimer = 2
    } else {
      this.battleState.comboCount = 1
      this.battleState.comboTimer = 2
    }
    this.battleState.lastHitTime = now
    
    const comboBonus = 1 + (this.battleState.comboCount - 1) * 0.1
    const baseAttack = this.getPlayerAttack()
    let damage = Math.floor(baseAttack * comboBonus)
    let isCrit = false
    
    if (Math.random() < this.getPlayerCritRate()) {
      const critMultiplier = 1.5 + this.getPlayerCritDamage()
      damage = Math.floor(damage * critMultiplier)
      isCrit = true
    }
    
    const weapon = this.equipmentSlots.weapon
    if (weapon && weapon.fireDamage) {
      damage += weapon.fireDamage
    }
    
    if (this.berserkEffect.active) {
      damage = Math.floor(damage * 1.5)
    }
    
    this.currentMonster.hp -= damage
    this.currentMonster.state = 'hurt'
    this.currentMonster.hurtFrame = 0
    
    this.addDamageText(this.currentMonster.x, this.currentMonster.y - 40, damage, isCrit)
    this.createAttackParticles(this.currentMonster.x, this.currentMonster.y, isCrit ? '#fbbf24' : '#4ade80')
    this.addScreenShake(isCrit ? 8 : 4, 0.1)
    this.hitFlash = 0.2
    
    this.playSound('attack')
    this.playSound('monster_hurt')
    
    this.player.mp = Math.min(this.player.maxMp, this.player.mp + 10)
    
    const attackSpeed = this.getAttackSpeed()
    this.battleState.attackCooldown = 0.6 / attackSpeed
    
    const lifesteal = this.getLifesteal()
    if (lifesteal > 0) {
      const heal = Math.floor(damage * lifesteal)
      this.player.hp = Math.min(this.player.maxHp, this.player.hp + heal)
      this.addFloatingText(this.player.x, this.player.y - 30, `+${heal}`, '#4ade80', 12)
    }
    
    if (this.currentMonster.hp <= 0) {
      this.currentMonster.hp = 0
      this.currentMonster.state = 'death'
      this.currentMonster.deathFrame = 0
      this.createDeathParticles(this.currentMonster.x, this.currentMonster.y, 
        this.levels[this.selectedLevel].monster)
    }
  }
  
  playerDash() {
    if (this.player.dashCooldown > 0 || this.player.isDashing) return
    
    this.player.isDashing = true
    this.player.dashFrame = 0
    this.player.invincible = true
    this.player.invincibleTime = 0.3
    this.player.dashCooldown = 2
    
    this.playSound('wind')
    
    if (this.tutorialMode) {
      this.completeTutorialStep('dash')
    }
  }
  
  useSkill(slotName) {
    const skillId = this.skills[slotName]
    if (!skillId) return
    
    const skill = this.allSkills[skillId]
    if (!skill || skill.currentCooldown > 0) return
    if (this.player.mp < skill.manaCost) return
    
    this.player.mp -= skill.manaCost
    skill.currentCooldown = skill.cooldown
    skill.useCount++
    
    if (skill.useCount % 10 === 0 && skill.level < 5) {
      skill.level++
      this.addFloatingText(this.width/2, this.height/2, `${skill.name} 升级!`, '#fbbf24', 14)
    }
    
    switch (skill.id) {
      case 'quxufu':
        this.castQuxufu(skill)
        break
      case 'jiezhenzhen':
        this.castJiezhenzhen(skill)
        break
      case 'baizeshiyao':
        this.castBaizeshiyao(skill)
        break
      case 'xingtianzhanyi':
        this.castXingtianzhanyi(skill)
        break
      case 'yinglongxingyu':
        this.castYinglongxingyu(skill)
        break
      case 'jingweitianhai':
        this.castJingweitianhai(skill)
        break
    }
    
    if (this.tutorialMode) {
      this.completeTutorialStep('skill')
    }
  }
  
  castQuxufu(skill) {
    if (!this.currentMonster) return
    
    const damage = skill.damage + skill.level * 5
    this.currentMonster.hp -= damage
    this.currentMonster.state = 'hurt'
    this.currentMonster.hurtFrame = 0
    
    this.skillEffects.push({
      type: 'projectile',
      x: this.player.x,
      y: this.player.y,
      vx: (this.currentMonster.x - this.player.x) * 3,
      vy: (this.currentMonster.y - this.player.y) * 3,
      size: 15,
      color: '#fbbf24',
      life: 0.3,
      maxLife: 0.3
    })
    
    this.addDamageText(this.currentMonster.x, this.currentMonster.y - 40, damage, true, '驱邪符')
    this.playSound('thunder')
  }
  
  castJiezhenzhen(skill) {
    this.barrierEffect.active = true
    this.barrierEffect.duration = skill.duration
    this.barrierEffect.reduction = 0.3 + skill.level * 0.05
    
    this.skillEffects.push({
      type: 'barrier',
      x: this.player.x,
      y: this.player.y,
      size: 50,
      color: '#3b82f6',
      life: 0.5,
      maxLife: 0.5
    })
    
    this.addFloatingText(this.player.x, this.player.y - 50, '结界开启!', '#3b82f6', 14)
    this.playSound('charge')
  }
  
  castBaizeshiyao(skill) {
    this.weaknessRevealed = true
    this.weaknessTimer = skill.duration
    this.addFloatingText(this.width/2, this.height * 0.3, '弱点已揭示!', '#4ade80', 14)
    this.playSound('charge')
  }
  
  castXingtianzhanyi(skill) {
    this.berserkEffect.active = true
    this.berserkEffect.duration = skill.duration
    this.addFloatingText(this.player.x, this.player.y - 50, '刑天战意!', '#ef4444', 16)
    this.playSound('ultimate')
  }
  
  castYinglongxingyu(skill) {
    this.rainEffect.active = true
    this.rainEffect.duration = skill.duration
    this.rainEffect.damage = skill.damage + skill.level * 3
    this.addFloatingText(this.width/2, this.height * 0.3, '应龙行雨!', '#74c0fc', 16)
    this.playSound('thunder')
  }
  
  castJingweitianhai(skill) {
    if (!this.currentMonster) return
    
    skill.stacks++
    const damage = skill.damage + skill.level * 2
    this.currentMonster.hp -= damage
    
    if (skill.stacks >= skill.maxStacks) {
      const explosionDamage = skill.stacks * (skill.damage + skill.level * 5)
      this.currentMonster.hp -= explosionDamage
      this.addDamageText(this.currentMonster.x, this.currentMonster.y - 60, explosionDamage, true, '填海爆发!')
      this.createAttackParticles(this.currentMonster.x, this.currentMonster.y, '#f97316', 15)
      skill.stacks = 0
    } else {
      this.addDamageText(this.currentMonster.x, this.currentMonster.y - 40, damage, false, `填海 x${skill.stacks}`)
    }
    
    this.playSound('attack')
  }
  
  useUltimate() {
    if (this.player.mp < this.player.maxMp) return
    if (this.player.isUsingUltimate || this.gamePaused) return
    
    this.player.isUsingUltimate = true
    this.player.ultimateFrame = 0
    this.player.mp = 0
    this.addScreenShake(15, 0.5)
    this.playSound('ultimate')
  }
  
  executeUltimate() {
    if (!this.currentMonster) return
    
    const baseAttack = this.getPlayerAttack()
    const damage = Math.floor(baseAttack * 4)
    
    this.currentMonster.hp -= damage
    this.currentMonster.state = 'hurt'
    this.currentMonster.hurtFrame = 0
    
    this.addDamageText(this.currentMonster.x, this.currentMonster.y - 40, damage, true, '大招!')
    this.createAttackParticles(this.currentMonster.x, this.currentMonster.y, '#ff6b35', 15)
    this.addScreenShake(12, 0.3)
    
    this.playSound('thunder')
    
    if (this.currentMonster.hp <= 0) {
      this.currentMonster.hp = 0
      this.currentMonster.state = 'death'
      this.currentMonster.deathFrame = 0
      this.createDeathParticles(this.currentMonster.x, this.currentMonster.y,
        this.levels[this.selectedLevel].monster)
    }
  }
  
  monsterAttack() {
    if (!this.currentMonster || this.currentMonster.state !== 'idle') return
    if (!this.battleState.inProgress || this.player.invincible) return
    
    let damage = Math.max(1, this.currentMonster.attack - this.getPlayerDefense())
    
    if (this.barrierEffect.active) {
      damage = Math.floor(damage * (1 - this.barrierEffect.reduction))
    }
    
    const armor = this.equipmentSlots.armor
    if (armor && armor.damageReduce) {
      damage = Math.floor(damage * (1 - armor.damageReduce))
    }
    
    if (this.berserkEffect.active) {
      damage = Math.floor(damage * 1.2)
    }
    
    this.player.hp -= damage
    
    if (armor && armor.reflect) {
      const reflectDamage = Math.floor(damage * armor.reflect)
      this.currentMonster.hp -= reflectDamage
      this.addDamageText(this.currentMonster.x, this.currentMonster.y - 20, reflectDamage, false, '反弹')
    }
    
    this.addDamageText(this.player.x, this.player.y - 40, damage, false, true)
    this.addScreenShake(6, 0.15)
    this.playSound('hurt')
    
    this.player.invincible = true
    this.player.invincibleTime = 0.8
    
    this.battleState.monsterAttackCooldown = 2
    
    if (this.player.hp <= 0) {
      this.player.hp = 0
      this.endBattle(false)
    }
  }
  
  onMonsterDeath() {
    this.playSound('victory')
    this.playSound('death')
    this.stopBGM()
    
    const level = this.levels[this.selectedLevel]
    const monster = this.monsters[level.monster]
    const codex = this.monsterCodex[level.monster]
    
    if (codex) {
      codex.timesDefeated++
      if (codex.unlockedLore < codex.lore.length - 1 && codex.timesDefeated % 3 === 0) {
        codex.unlockedLore++
      }
    }
    
    this.player.exp += monster.exp
    this.player.gold += monster.gold
    this.materials.jingpo.count++
    
    if (Math.random() < 0.3) {
      this.materials.linpian.count++
    }
    
    while (this.player.exp >= this.player.expToLevel && this.player.level < 10) {
      this.player.exp -= this.player.expToLevel
      this.player.level++
      this.player.expToLevel = Math.floor(this.player.expToLevel * 1.5)
      this.player.attack += 2
      this.player.defense += 1
      this.player.maxHp += 10
      this.player.hp = this.player.maxHp
      this.addFloatingText(this.width/2, this.height/2, `升级! Lv.${this.player.level}`, '#fbbf24', 20)
    }
    
    if (this.battleState.currentWave < this.battleState.totalWaves) {
      this.battleState.betweenWaves = true
      this.battleState.waveTimer = 2
      this.battleState.waveInProgress = false
    } else {
      level.completed = true
      
      const nextLevelKey = this.getNextLevel(this.selectedLevel)
      if (nextLevelKey) {
        this.levels[nextLevelKey].unlocked = true
      }
      
      this.checkDrops(this.selectedLevel)
      this.checkSkillUnlocks()
      
      this.endBattle(true)
    }
  }
  
  checkSkillUnlocks() {
    const defeatedCount = Object.values(this.monsterCodex).reduce((sum, m) => sum + m.timesDefeated, 0)
    
    if (defeatedCount >= 100 && !this.allSkills.xingtianzhanyi.unlocked) {
      this.allSkills.xingtianzhanyi.unlocked = true
      this.addFloatingText(this.width/2, this.height/2, '解锁技能: 刑天战意!', '#fbbf24', 16)
    }
    
    const discoveredCount = Object.values(this.monsterCodex).filter(m => m.discovered).length
    if (discoveredCount >= 3 && !this.allSkills.baizeshiyao.unlocked) {
      this.allSkills.baizeshiyao.unlocked = true
      this.addFloatingText(this.width/2, this.height/2, '解锁技能: 白泽识妖!', '#fbbf24', 16)
    }
    
    if (this.levels.guixu.completed && !this.allSkills.yinglongxingyu.unlocked) {
      this.allSkills.yinglongxingyu.unlocked = true
      this.addFloatingText(this.width/2, this.height/2, '解锁技能: 应龙行雨!', '#fbbf24', 16)
    }
  }
  
  getNextLevel(currentKey) {
    const order = ['qingqiu', 'kunlun', 'guixu']
    const idx = order.indexOf(currentKey)
    if (idx < order.length - 1) {
      return order[idx + 1]
    }
    return null
  }
  
  checkDrops(levelKey) {
    const monsterKey = this.levels[levelKey].monster
    this.battleState.dropItems = []
    
    const allItems = [
      ...Object.values(this.allEquipment.weapons),
      ...Object.values(this.allEquipment.armors),
      ...Object.values(this.allEquipment.accessories)
    ]
    
    allItems.forEach(item => {
      if (item.dropFrom === monsterKey && !item.owned) {
        if (Math.random() < 0.65) {
          item.owned = true
          this.battleState.dropItems.push(item)
        }
      }
    })
  }
  
  endBattle(victory) {
    this.battleState.inProgress = false
    this.battleState.victory = victory
    this.currentScene = 'result'
    this.equipmentMenuOpen = false
    this.skillMenuOpen = false
    this.gamePaused = false
    this.secretRealm.active = false
  }
  
  showShanhaijingPopup() {
    const level = this.levels[this.selectedLevel]
    this.shanhaijingPopup = {
      show: true,
      text: level.shanhaijing,
      alpha: 0,
      charIndex: 0,
      displayText: ''
    }
    this.currentScene = 'shanhaijing'
  }
  
  addDamageText(x, y, damage, isCrit, prefix = '') {
    const comboText = this.battleState.comboCount > 1 ? `x${this.battleState.comboCount} ` : ''
    this.battleState.damageTexts.push({
      x,
      y,
      text: prefix ? `${prefix} -${damage}` : `${comboText}${isCrit ? '暴击! ' : ''}-${damage}`,
      color: isCrit ? '#fbbf24' : '#e94560',
      size: isCrit ? 20 : 15,
      alpha: 1
    })
  }
  
  getPlayerAttack() {
    let attack = this.player.attack + (this.player.level - 1) * 2
    
    const weapon = this.equipmentSlots.weapon
    if (weapon && weapon.attack) {
      attack += weapon.attack
    }
    
    return attack
  }
  
  getPlayerDefense() {
    let defense = this.player.defense + (this.player.level - 1)
    
    const armor = this.equipmentSlots.armor
    if (armor && armor.defense) {
      defense += armor.defense
    }
    
    return defense
  }
  
  getPlayerSpeed() {
    let speed = this.player.speed
    
    const accessory = this.equipmentSlots.accessory
    if (accessory && accessory.speedBonus) {
      speed *= (1 + accessory.speedBonus)
    }
    
    return speed
  }
  
  getPlayerCritRate() {
    let critRate = this.player.critRate
    
    const weapon = this.equipmentSlots.weapon
    if (weapon && weapon.critRate) {
      critRate += weapon.critRate
    }
    
    const accessory = this.equipmentSlots.accessory
    if (accessory && accessory.critRate) {
      critRate += accessory.critRate
    }
    
    return Math.min(critRate, 1)
  }
  
  getPlayerCritDamage() {
    let bonus = this.player.critDamage
    
    const accessory = this.equipmentSlots.accessory
    if (accessory && accessory.critDamage) {
      bonus += accessory.critDamage
    }
    
    return bonus
  }
  
  getAttackSpeed() {
    let speed = 1
    const weapon = this.equipmentSlots.weapon
    if (weapon && weapon.attackSpeed) {
      speed += weapon.attackSpeed
    }
    return speed
  }
  
  getLifesteal() {
    const accessory = this.equipmentSlots.accessory
    if (accessory && accessory.lifesteal) {
      return accessory.lifesteal
    }
    return 0
  }
}
