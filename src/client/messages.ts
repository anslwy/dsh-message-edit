export type MessageLocale = 'en' | 'zh'

export interface MessageStrings {
  blockTitle: {
    user: string
    assistantReasoning: string
    assistantResponse: string
    assistantMessage: string
    fallback: string
  }
  actions: {
    save: string
    cancel: string
    edit: string
    retryTurn: string
    regenerate: string
    regenerating: string
    retrying: string
    undoCurrentEffect: string
    redoNextEffect: string
    redoLatestEffect: (branches: number) => string
    applyAndRegenerate: string
    reload: string
  }
  header: {
    undoLabel: string
    undoTitle: string
    counterEmpty: string
    counter: (depth: number, versions: number) => string
    redoLabel: string
    redoTitle: (branches: number) => string
  }
  timeline: {
    loading: string
    refreshing: string
    title: string
    intro: string
    continuationPolicy: string
    truncate: string
    preserve: string
    regenerateLastReply: string
    versionTimeline: string
    currentEffectChain: (depth: number) => string
    settledMessages: string
    empty: string
    turn: (turn: number) => string
    emptyUserInput: string
    before: (value: string) => string
    after: (value: string) => string
    emptyContent: string
    current: string
    onPath: string
    originalVersion: string
    externalBranch: string
    editorHint: string
  }
}

const EN: MessageStrings = {
  blockTitle: {
    user: 'Edit user message',
    assistantReasoning: 'Edit assistant reasoning',
    assistantResponse: 'Edit assistant response', assistantMessage: 'Edit assistant message',
    fallback: 'Edit message',
  },
  actions: {
    save: 'Save', cancel: 'Cancel', edit: 'Edit', retryTurn: 'Retry this turn',
    regenerate: 'Regenerate', regenerating: 'Regenerating…', retrying: 'Retrying…', undoCurrentEffect: 'Undo current effect',
    redoNextEffect: 'Redo next effect', redoLatestEffect: branches => `Redo latest branch (${String(branches)})`,
    applyAndRegenerate: 'Apply and regenerate', reload: 'Reload',
  },
  header: {
    undoLabel: 'Undo current version effect', undoTitle: 'Undo current effect, keeping earlier effects',
    counterEmpty: 'Effects —', counter: (depth, versions) => `Effects ${String(depth)} levels · ${String(versions)} versions`,
    redoLabel: 'Redo next version effect', redoTitle: branches => `Redo latest effect (plus ${String(branches)} other branches)`,
  },
  timeline: {
    loading: 'Loading message timeline…', refreshing: 'Refreshing timeline…', title: 'Message editing and regeneration',
    intro: 'Each change is recorded with its restore version; the turn and its complete tool chain are recalculated as one unit.',
    continuationPolicy: 'Continuation policy', truncate: 'Truncate following turns (default)',
    preserve: 'Preserve input and regenerate following turns', regenerateLastReply: 'Regenerate last reply',
    versionTimeline: 'Version timeline', currentEffectChain: depth => `Current effect chain: ${String(depth)} levels`,
    settledMessages: 'Settled messages', empty: 'The current session has no editable settled turns yet.',
    turn: turn => `Turn ${String(turn)}`, emptyUserInput: '(empty user input)',
    before: value => `Before: ${value || '(empty)'}`, after: value => `After: ${value || '(empty)'}`,
    emptyContent: '(empty content)', current: 'Current', onPath: 'On path',
    originalVersion: 'Original version', externalBranch: 'External branch',
    editorHint: 'A new branch starts before this turn; the original version remains unchanged.',
  },
}

const ZH: MessageStrings = {
  blockTitle: { user: '编辑用户消息', assistantReasoning: '编辑助手思考', assistantResponse: '编辑助手回复', assistantMessage: '编辑助手消息', fallback: '编辑消息' },
  actions: {
    save: '保存', cancel: '取消', edit: '编辑', retryTurn: '重试此回合', regenerate: '重生成', regenerating: '正在重生成…', retrying: '正在重试…',
    undoCurrentEffect: '撤销当前效果', redoNextEffect: '重施加下一效果', redoLatestEffect: branches => `重施加最新分支（${String(branches)}）`,
    applyAndRegenerate: '应用并重生成', reload: '重新载入',
  },
  header: {
    undoLabel: '撤销当前版本效果', undoTitle: '撤销当前效果，保留更早效果', counterEmpty: '效果 —',
    counter: (depth, versions) => `效果 ${String(depth)} 层 · ${String(versions)} 版`, redoLabel: '重施加下一版本效果',
    redoTitle: branches => `重施加最新效果（另有 ${String(branches)} 个分支）`,
  },
  timeline: {
    loading: '正在载入消息时间线…', refreshing: '正在刷新时间线…', title: '消息编辑与重生成',
    intro: '每次修改都会与其恢复版本成对记录；回合及其完整工具链作为一个整体重新计算。', continuationPolicy: '后续策略',
    truncate: '截断后续（默认）', preserve: '保留输入并重生成后续', regenerateLastReply: '重生成最后回复', versionTimeline: '版本时间线',
    currentEffectChain: depth => `当前效果链 ${String(depth)} 层`, settledMessages: '已落定消息', empty: '当前会话还没有可编辑的已落定回合。',
    turn: turn => `回合 ${String(turn)}`, emptyUserInput: '（空用户输入）', before: value => `原：${value || '（空）'}`, after: value => `新：${value || '（空）'}`,
    emptyContent: '（空内容）', current: '当前', onPath: '链上', originalVersion: '原始版本', externalBranch: '外部分支',
    editorHint: '将从该回合之前分支，原版本保持不变。',
  },
}

export function getMessages(): MessageStrings {
  const language = typeof navigator === 'undefined' ? 'en' : navigator.language.toLowerCase()
  return language.startsWith('zh') ? ZH : EN
}

export function getMessageLocale(): MessageLocale {
  return getMessages() === ZH ? 'zh' : 'en'
}
