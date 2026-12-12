var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// ../node_modules/@probe.gl/env/dist/lib/globals.js
var window_, document_, process_, console_, navigator_;
var init_globals = __esm({
  "../node_modules/@probe.gl/env/dist/lib/globals.js"() {
    window_ = globalThis;
    document_ = globalThis.document || {};
    process_ = globalThis.process || {};
    console_ = globalThis.console;
    navigator_ = globalThis.navigator || {};
  }
});

// ../node_modules/@probe.gl/env/dist/lib/is-electron.js
function isElectron(mockUserAgent) {
  if (typeof window !== "undefined" && window.process?.type === "renderer") {
    return true;
  }
  if (typeof process !== "undefined" && Boolean(process.versions?.["electron"])) {
    return true;
  }
  const realUserAgent = typeof navigator !== "undefined" && navigator.userAgent;
  const userAgent = mockUserAgent || realUserAgent;
  return Boolean(userAgent && userAgent.indexOf("Electron") >= 0);
}
var init_is_electron = __esm({
  "../node_modules/@probe.gl/env/dist/lib/is-electron.js"() {
  }
});

// ../node_modules/@probe.gl/env/dist/lib/is-browser.js
function isBrowser() {
  const isNode = (
    // @ts-expect-error
    typeof process === "object" && String(process) === "[object process]" && !process?.browser
  );
  return !isNode || isElectron();
}
var init_is_browser = __esm({
  "../node_modules/@probe.gl/env/dist/lib/is-browser.js"() {
    init_is_electron();
  }
});

// ../node_modules/@probe.gl/env/dist/lib/get-browser.js
function getBrowser(mockUserAgent) {
  if (!mockUserAgent && !isBrowser()) {
    return "Node";
  }
  if (isElectron(mockUserAgent)) {
    return "Electron";
  }
  const userAgent = mockUserAgent || navigator_.userAgent || "";
  if (userAgent.indexOf("Edge") > -1) {
    return "Edge";
  }
  if (globalThis.chrome) {
    return "Chrome";
  }
  if (globalThis.safari) {
    return "Safari";
  }
  if (globalThis.mozInnerScreenX) {
    return "Firefox";
  }
  return "Unknown";
}
var init_get_browser = __esm({
  "../node_modules/@probe.gl/env/dist/lib/get-browser.js"() {
    init_is_browser();
    init_is_electron();
    init_globals();
  }
});

// ../node_modules/@probe.gl/env/dist/index.js
var VERSION;
var init_dist = __esm({
  "../node_modules/@probe.gl/env/dist/index.js"() {
    init_globals();
    init_is_browser();
    init_get_browser();
    VERSION = true ? "4.1.2" : "untranspiled source";
  }
});

// ../node_modules/@probe.gl/log/dist/utils/assert.js
function assert(condition, message) {
  if (!condition) {
    throw new Error(message || "Assertion failed");
  }
}
var init_assert = __esm({
  "../node_modules/@probe.gl/log/dist/utils/assert.js"() {
  }
});

// ../node_modules/@probe.gl/log/dist/loggers/log-utils.js
function normalizeLogLevel(logLevel) {
  if (!logLevel) {
    return 0;
  }
  let resolvedLevel;
  switch (typeof logLevel) {
    case "number":
      resolvedLevel = logLevel;
      break;
    case "object":
      resolvedLevel = logLevel.logLevel || logLevel.priority || 0;
      break;
    default:
      return 0;
  }
  assert(Number.isFinite(resolvedLevel) && resolvedLevel >= 0);
  return resolvedLevel;
}
function normalizeArguments(opts) {
  const { logLevel, message } = opts;
  opts.logLevel = normalizeLogLevel(logLevel);
  const args = opts.args ? Array.from(opts.args) : [];
  while (args.length && args.shift() !== message) {
  }
  switch (typeof logLevel) {
    case "string":
    case "function":
      if (message !== void 0) {
        args.unshift(message);
      }
      opts.message = logLevel;
      break;
    case "object":
      Object.assign(opts, logLevel);
      break;
    default:
  }
  if (typeof opts.message === "function") {
    opts.message = opts.message();
  }
  const messageType = typeof opts.message;
  assert(messageType === "string" || messageType === "object");
  return Object.assign(opts, { args }, opts.opts);
}
var init_log_utils = __esm({
  "../node_modules/@probe.gl/log/dist/loggers/log-utils.js"() {
    init_assert();
  }
});

// ../node_modules/@probe.gl/log/dist/loggers/base-log.js
var noop, BaseLog;
var init_base_log = __esm({
  "../node_modules/@probe.gl/log/dist/loggers/base-log.js"() {
    init_log_utils();
    noop = () => {
    };
    BaseLog = class {
      constructor({ level = 0 } = {}) {
        this.userData = {};
        this._onceCache = /* @__PURE__ */ new Set();
        this._level = level;
      }
      set level(newLevel) {
        this.setLevel(newLevel);
      }
      get level() {
        return this.getLevel();
      }
      setLevel(level) {
        this._level = level;
        return this;
      }
      getLevel() {
        return this._level;
      }
      // Unconditional logging
      warn(message, ...args) {
        return this._log("warn", 0, message, args, { once: true });
      }
      error(message, ...args) {
        return this._log("error", 0, message, args);
      }
      // Conditional logging
      log(logLevel, message, ...args) {
        return this._log("log", logLevel, message, args);
      }
      info(logLevel, message, ...args) {
        return this._log("info", logLevel, message, args);
      }
      once(logLevel, message, ...args) {
        return this._log("once", logLevel, message, args, { once: true });
      }
      _log(type, logLevel, message, args, options = {}) {
        const normalized = normalizeArguments({
          logLevel,
          message,
          args: this._buildArgs(logLevel, message, args),
          opts: options
        });
        return this._createLogFunction(type, normalized, options);
      }
      _buildArgs(logLevel, message, args) {
        return [logLevel, message, ...args];
      }
      _createLogFunction(type, normalized, options) {
        if (!this._shouldLog(normalized.logLevel)) {
          return noop;
        }
        const tag = this._getOnceTag(options.tag ?? normalized.tag ?? normalized.message);
        if ((options.once || normalized.once) && tag !== void 0) {
          if (this._onceCache.has(tag)) {
            return noop;
          }
          this._onceCache.add(tag);
        }
        return this._emit(type, normalized);
      }
      _shouldLog(logLevel) {
        return this.getLevel() >= normalizeLogLevel(logLevel);
      }
      _getOnceTag(tag) {
        if (tag === void 0) {
          return void 0;
        }
        try {
          return typeof tag === "string" ? tag : String(tag);
        } catch {
          return void 0;
        }
      }
    };
  }
});

// ../node_modules/@probe.gl/log/dist/utils/local-storage.js
function getStorage(type) {
  try {
    const storage = window[type];
    const x = "__storage_test__";
    storage.setItem(x, x);
    storage.removeItem(x);
    return storage;
  } catch (e) {
    return null;
  }
}
var LocalStorage;
var init_local_storage = __esm({
  "../node_modules/@probe.gl/log/dist/utils/local-storage.js"() {
    LocalStorage = class {
      constructor(id, defaultConfig, type = "sessionStorage") {
        this.storage = getStorage(type);
        this.id = id;
        this.config = defaultConfig;
        this._loadConfiguration();
      }
      getConfiguration() {
        return this.config;
      }
      setConfiguration(configuration) {
        Object.assign(this.config, configuration);
        if (this.storage) {
          const serialized = JSON.stringify(this.config);
          this.storage.setItem(this.id, serialized);
        }
      }
      // Get config from persistent store, if available
      _loadConfiguration() {
        let configuration = {};
        if (this.storage) {
          const serializedConfiguration = this.storage.getItem(this.id);
          configuration = serializedConfiguration ? JSON.parse(serializedConfiguration) : {};
        }
        Object.assign(this.config, configuration);
        return this;
      }
    };
  }
});

// ../node_modules/@probe.gl/log/dist/utils/formatters.js
function formatTime(ms) {
  let formatted;
  if (ms < 10) {
    formatted = `${ms.toFixed(2)}ms`;
  } else if (ms < 100) {
    formatted = `${ms.toFixed(1)}ms`;
  } else if (ms < 1e3) {
    formatted = `${ms.toFixed(0)}ms`;
  } else {
    formatted = `${(ms / 1e3).toFixed(2)}s`;
  }
  return formatted;
}
function leftPad(string, length = 8) {
  const padLength = Math.max(length - string.length, 0);
  return `${" ".repeat(padLength)}${string}`;
}
var init_formatters = __esm({
  "../node_modules/@probe.gl/log/dist/utils/formatters.js"() {
  }
});

// ../node_modules/@probe.gl/log/dist/utils/color.js
function getColor(color) {
  if (typeof color !== "string") {
    return color;
  }
  color = color.toUpperCase();
  return COLOR[color] || COLOR.WHITE;
}
function addColor(string, color, background) {
  if (!isBrowser && typeof string === "string") {
    if (color) {
      const colorCode = getColor(color);
      string = `\x1B[${colorCode}m${string}\x1B[39m`;
    }
    if (background) {
      const colorCode = getColor(background);
      string = `\x1B[${colorCode + BACKGROUND_INCREMENT}m${string}\x1B[49m`;
    }
  }
  return string;
}
var COLOR, BACKGROUND_INCREMENT;
var init_color = __esm({
  "../node_modules/@probe.gl/log/dist/utils/color.js"() {
    init_dist();
    (function(COLOR2) {
      COLOR2[COLOR2["BLACK"] = 30] = "BLACK";
      COLOR2[COLOR2["RED"] = 31] = "RED";
      COLOR2[COLOR2["GREEN"] = 32] = "GREEN";
      COLOR2[COLOR2["YELLOW"] = 33] = "YELLOW";
      COLOR2[COLOR2["BLUE"] = 34] = "BLUE";
      COLOR2[COLOR2["MAGENTA"] = 35] = "MAGENTA";
      COLOR2[COLOR2["CYAN"] = 36] = "CYAN";
      COLOR2[COLOR2["WHITE"] = 37] = "WHITE";
      COLOR2[COLOR2["BRIGHT_BLACK"] = 90] = "BRIGHT_BLACK";
      COLOR2[COLOR2["BRIGHT_RED"] = 91] = "BRIGHT_RED";
      COLOR2[COLOR2["BRIGHT_GREEN"] = 92] = "BRIGHT_GREEN";
      COLOR2[COLOR2["BRIGHT_YELLOW"] = 93] = "BRIGHT_YELLOW";
      COLOR2[COLOR2["BRIGHT_BLUE"] = 94] = "BRIGHT_BLUE";
      COLOR2[COLOR2["BRIGHT_MAGENTA"] = 95] = "BRIGHT_MAGENTA";
      COLOR2[COLOR2["BRIGHT_CYAN"] = 96] = "BRIGHT_CYAN";
      COLOR2[COLOR2["BRIGHT_WHITE"] = 97] = "BRIGHT_WHITE";
    })(COLOR || (COLOR = {}));
    BACKGROUND_INCREMENT = 10;
  }
});

// ../node_modules/@probe.gl/log/dist/utils/autobind.js
function autobind(obj, predefined = ["constructor"]) {
  const proto = Object.getPrototypeOf(obj);
  const propNames = Object.getOwnPropertyNames(proto);
  const object = obj;
  for (const key of propNames) {
    const value = object[key];
    if (typeof value === "function") {
      if (!predefined.find((name) => key === name)) {
        object[key] = value.bind(obj);
      }
    }
  }
}
var init_autobind = __esm({
  "../node_modules/@probe.gl/log/dist/utils/autobind.js"() {
  }
});

// ../node_modules/@probe.gl/log/dist/probe.js
var Probe, probe;
var init_probe = __esm({
  "../node_modules/@probe.gl/log/dist/probe.js"() {
    init_dist();
    Probe = class {
      getHighResolutionTimer() {
        let timestamp;
        if (isBrowser() && window_.performance) {
          timestamp = window_?.performance?.now?.();
        } else if ("hrtime" in process_) {
          const timeParts = process_?.hrtime?.();
          timestamp = timeParts[0] * 1e3 + timeParts[1] / 1e6;
        } else {
          timestamp = Date.now();
        }
        return timestamp;
      }
      getMemoryUsageMB() {
        const performance = window_?.performance;
        const usedJSHeapSize = performance?.memory?.usedJSHeapSize;
        if (usedJSHeapSize === void 0 || usedJSHeapSize === null) {
          return null;
        }
        return Math.trunc(usedJSHeapSize / 1024 / 1024);
      }
    };
    probe = new Probe();
    globalThis.Probe = Probe;
    globalThis.probe = probe;
  }
});

// ../node_modules/@probe.gl/log/dist/loggers/probe-log.js
function decorateMessage(id, message, opts) {
  if (typeof message === "string") {
    const time = opts.time ? leftPad(formatTime(opts.total)) : "";
    message = opts.time ? `${id}: ${time}  ${message}` : `${id}: ${message}`;
    message = addColor(message, opts.color, opts.background);
  }
  return message;
}
function getTableHeader(table) {
  for (const key in table) {
    for (const title in table[key]) {
      return title || "untitled";
    }
  }
  return "empty";
}
var originalConsole, DEFAULT_LOG_CONFIGURATION, ProbeLog;
var init_probe_log = __esm({
  "../node_modules/@probe.gl/log/dist/loggers/probe-log.js"() {
    init_dist();
    init_base_log();
    init_local_storage();
    init_formatters();
    init_color();
    init_autobind();
    init_assert();
    init_probe();
    originalConsole = {
      debug: isBrowser() ? console.debug || console.log : console.log,
      log: console.log,
      info: console.info,
      warn: console.warn,
      error: console.error
    };
    DEFAULT_LOG_CONFIGURATION = {
      enabled: true,
      level: 0
    };
    ProbeLog = class extends BaseLog {
      constructor({ id } = { id: "" }) {
        super({ level: 0 });
        this.VERSION = VERSION;
        this._startTs = probe.getHighResolutionTimer();
        this._deltaTs = probe.getHighResolutionTimer();
        this.userData = {};
        this.LOG_THROTTLE_TIMEOUT = 0;
        this.id = id;
        this.userData = {};
        this._storage = new LocalStorage(`__probe-${this.id}__`, { [this.id]: DEFAULT_LOG_CONFIGURATION });
        this.timeStamp(`${this.id} started`);
        autobind(this);
        Object.seal(this);
      }
      isEnabled() {
        return this._getConfiguration().enabled;
      }
      getLevel() {
        return this._getConfiguration().level;
      }
      /** @return milliseconds, with fractions */
      getTotal() {
        return Number((probe.getHighResolutionTimer() - this._startTs).toPrecision(10));
      }
      /** @return milliseconds, with fractions */
      getDelta() {
        return Number((probe.getHighResolutionTimer() - this._deltaTs).toPrecision(10));
      }
      /** @deprecated use logLevel */
      set priority(newPriority) {
        this.level = newPriority;
      }
      /** @deprecated use logLevel */
      get priority() {
        return this.level;
      }
      /** @deprecated use logLevel */
      getPriority() {
        return this.level;
      }
      // Configure
      enable(enabled = true) {
        this._updateConfiguration({ enabled });
        return this;
      }
      setLevel(level) {
        this._updateConfiguration({ level });
        return this;
      }
      /** return the current status of the setting */
      get(setting) {
        return this._getConfiguration()[setting];
      }
      // update the status of the setting
      set(setting, value) {
        this._updateConfiguration({ [setting]: value });
      }
      /** Logs the current settings as a table */
      settings() {
        if (console.table) {
          console.table(this._storage.config);
        } else {
          console.log(this._storage.config);
        }
      }
      // Unconditional logging
      assert(condition, message) {
        if (!condition) {
          throw new Error(message || "Assertion failed");
        }
      }
      warn(message, ...args) {
        return this._log("warn", 0, message, args, {
          method: originalConsole.warn,
          once: true
        });
      }
      error(message, ...args) {
        return this._log("error", 0, message, args, {
          method: originalConsole.error
        });
      }
      /** Print a deprecation warning */
      deprecated(oldUsage, newUsage) {
        return this.warn(`\`${oldUsage}\` is deprecated and will be removed in a later version. Use \`${newUsage}\` instead`);
      }
      /** Print a removal warning */
      removed(oldUsage, newUsage) {
        return this.error(`\`${oldUsage}\` has been removed. Use \`${newUsage}\` instead`);
      }
      probe(logLevel, message, ...args) {
        const memoryUsageMB = probe.getMemoryUsageMB();
        if (memoryUsageMB !== null) {
          const memoryUsagePrefix = `${memoryUsageMB}MB `;
          if (typeof message === "function") {
            message = () => `${memoryUsagePrefix}${message()}`;
          } else if (typeof message === "string") {
            message = `${memoryUsagePrefix}${message}`;
          }
        }
        return this._log("log", logLevel, message, args, {
          method: originalConsole.log,
          time: true,
          once: true
        });
      }
      log(logLevel, message, ...args) {
        return this._log("log", logLevel, message, args, {
          method: originalConsole.debug
        });
      }
      info(logLevel, message, ...args) {
        return this._log("info", logLevel, message, args, { method: console.info });
      }
      once(logLevel, message, ...args) {
        return this._log("once", logLevel, message, args, {
          method: originalConsole.debug || originalConsole.info,
          once: true
        });
      }
      /** Logs an object as a table */
      table(logLevel, table, columns) {
        if (table) {
          return this._log("table", logLevel, table, columns && [columns] || [], {
            method: console.table || noop,
            tag: getTableHeader(table)
          });
        }
        return noop;
      }
      time(logLevel, message) {
        return this._log("time", logLevel, message, [], {
          method: console.time ? console.time : console.info
        });
      }
      timeEnd(logLevel, message) {
        return this._log("time", logLevel, message, [], {
          method: console.timeEnd ? console.timeEnd : console.info
        });
      }
      timeStamp(logLevel, message) {
        return this._log("time", logLevel, message, [], {
          method: console.timeStamp || noop
        });
      }
      group(logLevel, message, opts = { collapsed: false }) {
        const method = (opts.collapsed ? console.groupCollapsed : console.group) || console.info;
        return this._log("group", logLevel, message, [], { method });
      }
      groupCollapsed(logLevel, message, opts = {}) {
        return this.group(logLevel, message, Object.assign({}, opts, { collapsed: true }));
      }
      groupEnd(logLevel) {
        return this._log("groupEnd", logLevel, "", [], {
          method: console.groupEnd || noop
        });
      }
      // EXPERIMENTAL
      withGroup(logLevel, message, func) {
        this.group(logLevel, message)();
        try {
          func();
        } finally {
          this.groupEnd(logLevel)();
        }
      }
      trace() {
        if (console.trace) {
          console.trace();
        }
      }
      _shouldLog(logLevel) {
        return this.isEnabled() && super._shouldLog(logLevel);
      }
      _emit(_type, normalized) {
        const method = normalized.method;
        assert(method);
        normalized.total = this.getTotal();
        normalized.delta = this.getDelta();
        this._deltaTs = probe.getHighResolutionTimer();
        const message = decorateMessage(this.id, normalized.message, normalized);
        return method.bind(console, message, ...normalized.args);
      }
      _getConfiguration() {
        if (!this._storage.config[this.id]) {
          this._updateConfiguration(DEFAULT_LOG_CONFIGURATION);
        }
        return this._storage.config[this.id];
      }
      _updateConfiguration(configuration) {
        const currentConfiguration = this._storage.config[this.id] || {
          ...DEFAULT_LOG_CONFIGURATION
        };
        this._storage.setConfiguration({
          [this.id]: { ...currentConfiguration, ...configuration }
        });
      }
    };
    ProbeLog.VERSION = VERSION;
  }
});

// ../node_modules/@probe.gl/log/dist/init.js
var init_init = __esm({
  "../node_modules/@probe.gl/log/dist/init.js"() {
    init_probe();
    if (!globalThis.probe) {
      globalThis.probe = probe;
    }
  }
});

// ../node_modules/@probe.gl/log/dist/index.js
var dist_default;
var init_dist2 = __esm({
  "../node_modules/@probe.gl/log/dist/index.js"() {
    init_probe_log();
    init_probe_log();
    init_init();
    dist_default = new ProbeLog({ id: "@probe.gl/log" });
  }
});

// ../node_modules/@luma.gl/core/dist/utils/log.js
var log;
var init_log = __esm({
  "../node_modules/@luma.gl/core/dist/utils/log.js"() {
    init_dist2();
    log = new ProbeLog({ id: "luma.gl" });
  }
});

// ../node_modules/@luma.gl/core/dist/adapter/device-defaults.js
function _getDefaultDebugValue(logDebugValue, nodeEnv) {
  if (logDebugValue !== void 0 && logDebugValue !== null) {
    return Boolean(logDebugValue);
  }
  if (nodeEnv !== void 0) {
    return nodeEnv !== "production";
  }
  return false;
}
function getDefaultDebugValue() {
  return _getDefaultDebugValue(log.get("debug"), getNodeEnv());
}
function getNodeEnv() {
  const processObject = globalThis.process;
  if (!processObject?.env) {
    return void 0;
  }
  return processObject.env["NODE_ENV"];
}
var DEVICE_DEFAULT_PROPS;
var init_device_defaults = __esm({
  "../node_modules/@luma.gl/core/dist/adapter/device-defaults.js"() {
    init_log();
    DEVICE_DEFAULT_PROPS = {
      id: null,
      powerPreference: "high-performance",
      failIfMajorPerformanceCaveat: false,
      featureLevel: void 0,
      optionalFeatures: [],
      xrCompatible: false,
      createCanvasContext: void 0,
      // WebGL specific
      webgl: {},
      // Callbacks
      // eslint-disable-next-line handle-callback-err
      onError: (error, context) => {
      },
      onResize: (context, info) => {
        const [width, height] = context.getDevicePixelSize();
        log.log(1, `${context} resized => ${width}x${height}px`)();
      },
      onPositionChange: (context, info) => {
        const [left, top] = context.getPosition();
        log.log(1, `${context} repositioned => ${left},${top}`)();
      },
      onVisibilityChange: (context) => log.log(1, `${context} Visibility changed ${context.isVisible}`)(),
      onDevicePixelRatioChange: (context, info) => log.log(1, `${context} DPR changed ${info.oldRatio} => ${context.devicePixelRatio}`)(),
      // Debug flags
      debug: getDefaultDebugValue(),
      debugGPUTime: false,
      debugShaders: log.get("debug-shaders") || void 0,
      debugFramebuffers: Boolean(log.get("debug-framebuffers")),
      debugFactories: Boolean(log.get("debug-factories")),
      debugWebGL: Boolean(log.get("debug-webgl")),
      debugSpectorJS: void 0,
      // Note: log setting is queried by the spector.js code
      debugSpectorJSUrl: void 0,
      // Experimental
      _reuseDevices: false,
      _cacheShaders: true,
      _destroyShaders: false,
      _cachePipelines: true,
      _sharePipelines: true,
      _destroyPipelines: false,
      // TODO - Change these after confirming things work as expected
      _initializeFeatures: true,
      _disabledFeatures: {
        "compilation-status-async-webgl": true
      },
      // INTERNAL
      _handle: void 0
    };
  }
});

// ../node_modules/@probe.gl/stats/dist/utils/hi-res-timestamp.js
function getHiResTimestamp() {
  let timestamp;
  if (typeof window !== "undefined" && window.performance) {
    timestamp = window.performance.now();
  } else if (typeof process !== "undefined" && process.hrtime) {
    const timeParts = process.hrtime();
    timestamp = timeParts[0] * 1e3 + timeParts[1] / 1e6;
  } else {
    timestamp = Date.now();
  }
  return timestamp;
}
var init_hi_res_timestamp = __esm({
  "../node_modules/@probe.gl/stats/dist/utils/hi-res-timestamp.js"() {
  }
});

// ../node_modules/@probe.gl/stats/dist/lib/stat.js
var Stat;
var init_stat = __esm({
  "../node_modules/@probe.gl/stats/dist/lib/stat.js"() {
    init_hi_res_timestamp();
    Stat = class {
      constructor(name, type) {
        this.sampleSize = 1;
        this.time = 0;
        this.count = 0;
        this.samples = 0;
        this.lastTiming = 0;
        this.lastSampleTime = 0;
        this.lastSampleCount = 0;
        this._count = 0;
        this._time = 0;
        this._samples = 0;
        this._startTime = 0;
        this._timerPending = false;
        this.name = name;
        this.type = type;
        this.reset();
      }
      reset() {
        this.time = 0;
        this.count = 0;
        this.samples = 0;
        this.lastTiming = 0;
        this.lastSampleTime = 0;
        this.lastSampleCount = 0;
        this._count = 0;
        this._time = 0;
        this._samples = 0;
        this._startTime = 0;
        this._timerPending = false;
        return this;
      }
      setSampleSize(samples) {
        this.sampleSize = samples;
        return this;
      }
      /** Call to increment count (+1) */
      incrementCount() {
        this.addCount(1);
        return this;
      }
      /** Call to decrement count (-1) */
      decrementCount() {
        this.subtractCount(1);
        return this;
      }
      /** Increase count */
      addCount(value) {
        this._count += value;
        this._samples++;
        this._checkSampling();
        return this;
      }
      /** Decrease count */
      subtractCount(value) {
        this._count -= value;
        this._samples++;
        this._checkSampling();
        return this;
      }
      /** Add an arbitrary timing and bump the count */
      addTime(time) {
        this._time += time;
        this.lastTiming = time;
        this._samples++;
        this._checkSampling();
        return this;
      }
      /** Start a timer */
      timeStart() {
        this._startTime = getHiResTimestamp();
        this._timerPending = true;
        return this;
      }
      /** End a timer. Adds to time and bumps the timing count. */
      timeEnd() {
        if (!this._timerPending) {
          return this;
        }
        this.addTime(getHiResTimestamp() - this._startTime);
        this._timerPending = false;
        this._checkSampling();
        return this;
      }
      getSampleAverageCount() {
        return this.sampleSize > 0 ? this.lastSampleCount / this.sampleSize : 0;
      }
      /** Calculate average time / count for the previous window */
      getSampleAverageTime() {
        return this.sampleSize > 0 ? this.lastSampleTime / this.sampleSize : 0;
      }
      /** Calculate counts per second for the previous window */
      getSampleHz() {
        return this.lastSampleTime > 0 ? this.sampleSize / (this.lastSampleTime / 1e3) : 0;
      }
      getAverageCount() {
        return this.samples > 0 ? this.count / this.samples : 0;
      }
      /** Calculate average time / count */
      getAverageTime() {
        return this.samples > 0 ? this.time / this.samples : 0;
      }
      /** Calculate counts per second */
      getHz() {
        return this.time > 0 ? this.samples / (this.time / 1e3) : 0;
      }
      _checkSampling() {
        if (this._samples === this.sampleSize) {
          this.lastSampleTime = this._time;
          this.lastSampleCount = this._count;
          this.count += this._count;
          this.time += this._time;
          this.samples += this._samples;
          this._time = 0;
          this._count = 0;
          this._samples = 0;
        }
      }
    };
  }
});

// ../node_modules/@probe.gl/stats/dist/lib/stats.js
var Stats;
var init_stats = __esm({
  "../node_modules/@probe.gl/stats/dist/lib/stats.js"() {
    init_stat();
    Stats = class {
      constructor(options) {
        this.stats = {};
        this.id = options.id;
        this.stats = {};
        this._initializeStats(options.stats);
        Object.seal(this);
      }
      /** Acquire a stat. Create if it doesn't exist. */
      get(name, type = "count") {
        return this._getOrCreate({ name, type });
      }
      get size() {
        return Object.keys(this.stats).length;
      }
      /** Reset all stats */
      reset() {
        for (const stat of Object.values(this.stats)) {
          stat.reset();
        }
        return this;
      }
      forEach(fn) {
        for (const stat of Object.values(this.stats)) {
          fn(stat);
        }
      }
      getTable() {
        const table = {};
        this.forEach((stat) => {
          table[stat.name] = {
            time: stat.time || 0,
            count: stat.count || 0,
            average: stat.getAverageTime() || 0,
            hz: stat.getHz() || 0
          };
        });
        return table;
      }
      _initializeStats(stats = []) {
        stats.forEach((stat) => this._getOrCreate(stat));
      }
      _getOrCreate(stat) {
        const { name, type } = stat;
        let result = this.stats[name];
        if (!result) {
          if (stat instanceof Stat) {
            result = stat;
          } else {
            result = new Stat(name, type);
          }
          this.stats[name] = result;
        }
        return result;
      }
    };
  }
});

// ../node_modules/@probe.gl/stats/dist/index.js
var init_dist3 = __esm({
  "../node_modules/@probe.gl/stats/dist/index.js"() {
    init_stats();
    init_stat();
    init_hi_res_timestamp();
  }
});

// ../node_modules/@luma.gl/core/dist/utils/stats-manager.js
function initializeStats(stats, orderedStatNames) {
  const statsMap = stats.stats;
  let addedOrderedStat = false;
  for (const statName of orderedStatNames) {
    if (!statsMap[statName]) {
      stats.get(statName);
      addedOrderedStat = true;
    }
  }
  const statCount = Object.keys(statsMap).length;
  const cachedStats = ORDERED_STATS_CACHE.get(stats);
  if (!addedOrderedStat && cachedStats?.orderedStatNames === orderedStatNames && cachedStats.statCount === statCount) {
    return;
  }
  const reorderedStats = {};
  let orderedStatNamesSet = ORDERED_STAT_NAME_SET_CACHE.get(orderedStatNames);
  if (!orderedStatNamesSet) {
    orderedStatNamesSet = new Set(orderedStatNames);
    ORDERED_STAT_NAME_SET_CACHE.set(orderedStatNames, orderedStatNamesSet);
  }
  for (const statName of orderedStatNames) {
    if (statsMap[statName]) {
      reorderedStats[statName] = statsMap[statName];
    }
  }
  for (const [statName, stat] of Object.entries(statsMap)) {
    if (!orderedStatNamesSet.has(statName)) {
      reorderedStats[statName] = stat;
    }
  }
  for (const statName of Object.keys(statsMap)) {
    delete statsMap[statName];
  }
  Object.assign(statsMap, reorderedStats);
  ORDERED_STATS_CACHE.set(stats, { orderedStatNames, statCount });
}
var GPU_TIME_AND_MEMORY_STATS, GPU_TIME_AND_MEMORY_STAT_ORDER, ORDERED_STATS_CACHE, ORDERED_STAT_NAME_SET_CACHE, StatsManager, lumaStats;
var init_stats_manager = __esm({
  "../node_modules/@luma.gl/core/dist/utils/stats-manager.js"() {
    init_dist3();
    GPU_TIME_AND_MEMORY_STATS = "GPU Time and Memory";
    GPU_TIME_AND_MEMORY_STAT_ORDER = [
      "Adapter",
      "GPU",
      "GPU Type",
      "GPU Backend",
      "Frame Rate",
      "CPU Time",
      "GPU Time",
      "GPU Memory",
      "Buffer Memory",
      "Texture Memory",
      "External Buffer Memory",
      "External Texture Memory",
      "Swap Chain Texture"
    ];
    ORDERED_STATS_CACHE = /* @__PURE__ */ new WeakMap();
    ORDERED_STAT_NAME_SET_CACHE = /* @__PURE__ */ new WeakMap();
    StatsManager = class {
      stats = /* @__PURE__ */ new Map();
      getStats(name) {
        return this.get(name);
      }
      get(name) {
        if (!this.stats.has(name)) {
          this.stats.set(name, new Stats({ id: name }));
        }
        const stats = this.stats.get(name);
        if (name === GPU_TIME_AND_MEMORY_STATS) {
          initializeStats(stats, GPU_TIME_AND_MEMORY_STAT_ORDER);
        }
        return stats;
      }
    };
    lumaStats = new StatsManager();
  }
});

// ../node_modules/@luma.gl/core/dist/adapter/adapter.js
function getPageLoadPromise() {
  if (!pageLoadPromise) {
    if (isPageLoaded() || typeof window === "undefined") {
      pageLoadPromise = Promise.resolve();
    } else {
      pageLoadPromise = new Promise((resolve) => window.addEventListener("load", () => resolve()));
    }
  }
  return pageLoadPromise;
}
var Adapter, isPage, isPageLoaded, pageLoadPromise;
var init_adapter = __esm({
  "../node_modules/@luma.gl/core/dist/adapter/adapter.js"() {
    init_dist();
    Adapter = class {
      /**
       * Page load promise
       * Resolves when the DOM is loaded.
       * @note Since are be limitations on number of `load` event listeners,
       * it is recommended avoid calling this accessor until actually needed.
       * I.e. we don't call it unless you know that you will be looking up a string in the DOM.
       */
      get pageLoaded() {
        return getPageLoadPromise();
      }
    };
    isPage = isBrowser() && typeof document !== "undefined";
    isPageLoaded = () => isPage && document.readyState === "complete";
    pageLoadPromise = null;
  }
});

// ../node_modules/@luma.gl/core/dist/utils/uid.js
function uid(id = "id") {
  uidCounters[id] = uidCounters[id] || 1;
  const count = uidCounters[id]++;
  return `${id}-${count}`;
}
var uidCounters;
var init_uid = __esm({
  "../node_modules/@luma.gl/core/dist/utils/uid.js"() {
    uidCounters = {};
  }
});

// ../node_modules/@luma.gl/core/dist/adapter/resources/resource.js
function selectivelyMerge(props, defaultProps) {
  const mergedProps = { ...defaultProps };
  for (const key in props) {
    if (props[key] !== void 0) {
      mergedProps[key] = props[key];
    }
  }
  return mergedProps;
}
function initializeStats2(stats, orderedStatNames) {
  const statsMap = stats.stats;
  let addedOrderedStat = false;
  for (const statName of orderedStatNames) {
    if (!statsMap[statName]) {
      stats.get(statName);
      addedOrderedStat = true;
    }
  }
  const statCount = Object.keys(statsMap).length;
  const cachedStats = ORDERED_STATS_CACHE2.get(stats);
  if (!addedOrderedStat && cachedStats?.orderedStatNames === orderedStatNames && cachedStats.statCount === statCount) {
    return;
  }
  const reorderedStats = {};
  let orderedStatNamesSet = ORDERED_STAT_NAME_SET_CACHE2.get(orderedStatNames);
  if (!orderedStatNamesSet) {
    orderedStatNamesSet = new Set(orderedStatNames);
    ORDERED_STAT_NAME_SET_CACHE2.set(orderedStatNames, orderedStatNamesSet);
  }
  for (const statName of orderedStatNames) {
    if (statsMap[statName]) {
      reorderedStats[statName] = statsMap[statName];
    }
  }
  for (const [statName, stat] of Object.entries(statsMap)) {
    if (!orderedStatNamesSet.has(statName)) {
      reorderedStats[statName] = stat;
    }
  }
  for (const statName of Object.keys(statsMap)) {
    delete statsMap[statName];
  }
  Object.assign(statsMap, reorderedStats);
  ORDERED_STATS_CACHE2.set(stats, { orderedStatNames, statCount });
}
function getResourceCountStatOrder(device) {
  return device.type === "webgl" ? WEBGL_RESOURCE_COUNT_STAT_ORDER : BASE_RESOURCE_COUNT_STAT_ORDER;
}
function getCpuHotspotProfiler(device) {
  const profiler = device.userData[CPU_HOTSPOT_PROFILER_MODULE];
  return profiler?.enabled ? profiler : null;
}
function getTimestamp() {
  return globalThis.performance?.now?.() ?? Date.now();
}
function recordTransientCanvasResourceCreate(device, name) {
  const profiler = getCpuHotspotProfiler(device);
  if (!profiler || !profiler.activeDefaultFramebufferAcquireDepth) {
    return;
  }
  profiler.transientCanvasResourceCreates = (profiler.transientCanvasResourceCreates || 0) + 1;
  switch (name) {
    case "Texture":
      profiler.transientCanvasTextureCreates = (profiler.transientCanvasTextureCreates || 0) + 1;
      break;
    case "TextureView":
      profiler.transientCanvasTextureViewCreates = (profiler.transientCanvasTextureViewCreates || 0) + 1;
      break;
    case "Sampler":
      profiler.transientCanvasSamplerCreates = (profiler.transientCanvasSamplerCreates || 0) + 1;
      break;
    case "Framebuffer":
      profiler.transientCanvasFramebufferCreates = (profiler.transientCanvasFramebufferCreates || 0) + 1;
      break;
    default:
      break;
  }
}
function getCanonicalResourceName(resource) {
  let prototype = Object.getPrototypeOf(resource);
  while (prototype) {
    const parentPrototype = Object.getPrototypeOf(prototype);
    if (!parentPrototype || parentPrototype === Resource.prototype) {
      return getPrototypeToStringTag(prototype) || resource[Symbol.toStringTag] || resource.constructor.name;
    }
    prototype = parentPrototype;
  }
  return resource[Symbol.toStringTag] || resource.constructor.name;
}
function getPrototypeToStringTag(prototype) {
  const descriptor = Object.getOwnPropertyDescriptor(prototype, Symbol.toStringTag);
  if (typeof descriptor?.get === "function") {
    return descriptor.get.call(prototype);
  }
  if (typeof descriptor?.value === "string") {
    return descriptor.value;
  }
  return null;
}
var CPU_HOTSPOT_PROFILER_MODULE, RESOURCE_COUNTS_STATS, LEGACY_RESOURCE_COUNTS_STATS, GPU_TIME_AND_MEMORY_STATS2, BASE_RESOURCE_COUNT_ORDER, WEBGL_RESOURCE_COUNT_ORDER, BASE_RESOURCE_COUNT_STAT_ORDER, WEBGL_RESOURCE_COUNT_STAT_ORDER, ORDERED_STATS_CACHE2, ORDERED_STAT_NAME_SET_CACHE2, Resource;
var init_resource = __esm({
  "../node_modules/@luma.gl/core/dist/adapter/resources/resource.js"() {
    init_uid();
    CPU_HOTSPOT_PROFILER_MODULE = "cpu-hotspot-profiler";
    RESOURCE_COUNTS_STATS = "GPU Resource Counts";
    LEGACY_RESOURCE_COUNTS_STATS = "Resource Counts";
    GPU_TIME_AND_MEMORY_STATS2 = "GPU Time and Memory";
    BASE_RESOURCE_COUNT_ORDER = [
      "Resources",
      "Buffers",
      "Textures",
      "Samplers",
      "TextureViews",
      "Framebuffers",
      "QuerySets",
      "Shaders",
      "RenderPipelines",
      "ComputePipelines",
      "PipelineLayouts",
      "VertexArrays",
      "RenderPasss",
      "RenderBundleEncoders",
      "RenderBundles",
      "ComputePasss",
      "CommandEncoders",
      "CommandBuffers"
    ];
    WEBGL_RESOURCE_COUNT_ORDER = [
      "Resources",
      "Buffers",
      "Textures",
      "Samplers",
      "TextureViews",
      "Framebuffers",
      "QuerySets",
      "Shaders",
      "RenderPipelines",
      "SharedRenderPipelines",
      "ComputePipelines",
      "PipelineLayouts",
      "VertexArrays",
      "RenderPasss",
      "RenderBundleEncoders",
      "RenderBundles",
      "ComputePasss",
      "CommandEncoders",
      "CommandBuffers"
    ];
    BASE_RESOURCE_COUNT_STAT_ORDER = BASE_RESOURCE_COUNT_ORDER.flatMap((resourceType) => [
      `${resourceType} Created`,
      `${resourceType} Active`
    ]);
    WEBGL_RESOURCE_COUNT_STAT_ORDER = WEBGL_RESOURCE_COUNT_ORDER.flatMap((resourceType) => [
      `${resourceType} Created`,
      `${resourceType} Active`
    ]);
    ORDERED_STATS_CACHE2 = /* @__PURE__ */ new WeakMap();
    ORDERED_STAT_NAME_SET_CACHE2 = /* @__PURE__ */ new WeakMap();
    Resource = class {
      /** Default properties for resource */
      static defaultProps = {
        id: "undefined",
        handle: void 0,
        _isHandleBorrowed: false,
        userData: void 0
      };
      toString() {
        return `${this[Symbol.toStringTag] || this.constructor.name}:"${this.id}"`;
      }
      /** Compact serialization for assertion diffs and structured debug logs. */
      toJSON() {
        return this.toString();
      }
      /** props.id, for debugging. */
      id;
      /** The props that this resource was created with */
      props;
      /** User data object, reserved for the application */
      userData = {};
      /** The device that this resource is associated with - TODO can we remove this dup? */
      _device;
      /** Whether this resource has been destroyed */
      destroyed = false;
      /** For resources that allocate GPU memory */
      allocatedBytes = 0;
      /** Stats bucket currently holding the tracked allocation */
      allocatedBytesName = null;
      /** Attached resources will be destroyed when this resource is destroyed. Tracks auto-created "sub" resources. */
      _attachedResources = /* @__PURE__ */ new Set();
      /** Whether luma.gl created and owns the underlying resource handle. */
      get ownsHandle() {
        return (this.props.handle === void 0 || this.props.handle === null) && !this.isHandleBorrowed;
      }
      /** Whether luma.gl may only reference the opaque externally owned resource handle. */
      get isHandleBorrowed() {
        return Boolean(this.props._isHandleBorrowed);
      }
      /**
       * Create a new Resource. Called from Subclass
       */
      constructor(device, props, defaultProps) {
        if (!device) {
          throw new Error("no device");
        }
        this._device = device;
        this.props = selectivelyMerge(props, defaultProps);
        const id = this.props.id !== "undefined" ? this.props.id : uid(this[Symbol.toStringTag]);
        this.props.id = id;
        this.id = id;
        this.userData = this.props.userData || {};
        this.addStats();
      }
      /**
       * destroy can be called on any resource to release it before it is garbage collected.
       */
      destroy() {
        if (this.destroyed) {
          return;
        }
        this.destroyResource();
      }
      /** @deprecated Use destroy() */
      delete() {
        this.destroy();
        return this;
      }
      /**
       * Combines a map of user props and default props, only including props from defaultProps
       * @returns returns a map of overridden default props
       */
      getProps() {
        return this.props;
      }
      // ATTACHED RESOURCES
      /**
       * Attaches a resource. Attached resources are auto destroyed when this resource is destroyed
       * Called automatically when sub resources are auto created but can be called by application
       */
      attachResource(resource) {
        this._attachedResources.add(resource);
      }
      /**
       * Detach an attached resource. The resource will no longer be auto-destroyed when this resource is destroyed.
       */
      detachResource(resource) {
        this._attachedResources.delete(resource);
      }
      /**
       * Destroys a resource (only if owned), and removes from the owned (auto-destroy) list for this resource.
       */
      destroyAttachedResource(resource) {
        if (this._attachedResources.delete(resource)) {
          resource.destroy();
        }
      }
      /** Destroy all owned resources. Make sure the resources are no longer needed before calling. */
      destroyAttachedResources() {
        for (const resource of this._attachedResources) {
          resource.destroy();
        }
        this._attachedResources = /* @__PURE__ */ new Set();
      }
      // PROTECTED METHODS
      /** Perform all destroy steps. Can be called by derived resources when overriding destroy() */
      destroyResource() {
        if (this.destroyed) {
          return;
        }
        this.destroyAttachedResources();
        this.removeStats();
        this.destroyed = true;
      }
      /** Called by .destroy() to track object destruction. Subclass must call if overriding destroy() */
      removeStats() {
        const profiler = getCpuHotspotProfiler(this._device);
        const startTime = profiler ? getTimestamp() : 0;
        const statsObjects = [
          this._device.statsManager.getStats(RESOURCE_COUNTS_STATS),
          this._device.statsManager.getStats(LEGACY_RESOURCE_COUNTS_STATS)
        ];
        const orderedStatNames = getResourceCountStatOrder(this._device);
        for (const stats of statsObjects) {
          initializeStats2(stats, orderedStatNames);
        }
        const name = this.getStatsName();
        for (const stats of statsObjects) {
          stats.get("Resources Active").decrementCount();
          stats.get(`${name}s Active`).decrementCount();
        }
        if (profiler) {
          profiler.statsBookkeepingCalls = (profiler.statsBookkeepingCalls || 0) + 1;
          profiler.statsBookkeepingTimeMs = (profiler.statsBookkeepingTimeMs || 0) + (getTimestamp() - startTime);
        }
      }
      /** Called by subclass to track memory allocations */
      trackAllocatedMemory(bytes, name = this.getStatsName()) {
        const profiler = getCpuHotspotProfiler(this._device);
        const startTime = profiler ? getTimestamp() : 0;
        const stats = this._device.statsManager.getStats(GPU_TIME_AND_MEMORY_STATS2);
        if (this.allocatedBytes > 0 && this.allocatedBytesName) {
          stats.get("GPU Memory").subtractCount(this.allocatedBytes);
          stats.get(`${this.allocatedBytesName} Memory`).subtractCount(this.allocatedBytes);
        }
        stats.get("GPU Memory").addCount(bytes);
        stats.get(`${name} Memory`).addCount(bytes);
        if (profiler) {
          profiler.statsBookkeepingCalls = (profiler.statsBookkeepingCalls || 0) + 1;
          profiler.statsBookkeepingTimeMs = (profiler.statsBookkeepingTimeMs || 0) + (getTimestamp() - startTime);
        }
        this.allocatedBytes = bytes;
        this.allocatedBytesName = name;
      }
      /** Called by subclass to track handle-backed memory allocations separately from owned allocations */
      trackReferencedMemory(bytes, name = this.getStatsName()) {
        this.trackAllocatedMemory(bytes, `External ${name}`);
      }
      /** Called by subclass to track memory deallocations */
      trackDeallocatedMemory(name = this.getStatsName()) {
        if (this.allocatedBytes === 0) {
          this.allocatedBytesName = null;
          return;
        }
        const profiler = getCpuHotspotProfiler(this._device);
        const startTime = profiler ? getTimestamp() : 0;
        const stats = this._device.statsManager.getStats(GPU_TIME_AND_MEMORY_STATS2);
        stats.get("GPU Memory").subtractCount(this.allocatedBytes);
        stats.get(`${this.allocatedBytesName || name} Memory`).subtractCount(this.allocatedBytes);
        if (profiler) {
          profiler.statsBookkeepingCalls = (profiler.statsBookkeepingCalls || 0) + 1;
          profiler.statsBookkeepingTimeMs = (profiler.statsBookkeepingTimeMs || 0) + (getTimestamp() - startTime);
        }
        this.allocatedBytes = 0;
        this.allocatedBytesName = null;
      }
      /** Called by subclass to deallocate handle-backed memory tracked via trackReferencedMemory() */
      trackDeallocatedReferencedMemory(name = this.getStatsName()) {
        this.trackDeallocatedMemory(`Referenced ${name}`);
      }
      /** Called by resource constructor to track object creation */
      addStats() {
        const name = this.getStatsName();
        const profiler = getCpuHotspotProfiler(this._device);
        const startTime = profiler ? getTimestamp() : 0;
        const statsObjects = [
          this._device.statsManager.getStats(RESOURCE_COUNTS_STATS),
          this._device.statsManager.getStats(LEGACY_RESOURCE_COUNTS_STATS)
        ];
        const orderedStatNames = getResourceCountStatOrder(this._device);
        for (const stats of statsObjects) {
          initializeStats2(stats, orderedStatNames);
        }
        for (const stats of statsObjects) {
          stats.get("Resources Created").incrementCount();
          stats.get("Resources Active").incrementCount();
          stats.get(`${name}s Created`).incrementCount();
          stats.get(`${name}s Active`).incrementCount();
        }
        if (profiler) {
          profiler.statsBookkeepingCalls = (profiler.statsBookkeepingCalls || 0) + 1;
          profiler.statsBookkeepingTimeMs = (profiler.statsBookkeepingTimeMs || 0) + (getTimestamp() - startTime);
        }
        recordTransientCanvasResourceCreate(this._device, name);
      }
      /** Canonical resource name used for stats buckets. */
      getStatsName() {
        return getCanonicalResourceName(this);
      }
    };
  }
});

// ../node_modules/@luma.gl/core/dist/adapter/resources/buffer.js
var Buffer2;
var init_buffer = __esm({
  "../node_modules/@luma.gl/core/dist/adapter/resources/buffer.js"() {
    init_resource();
    Buffer2 = class _Buffer extends Resource {
      /** Index buffer */
      static INDEX = 16;
      /** Vertex buffer */
      static VERTEX = 32;
      /** Uniform buffer */
      static UNIFORM = 64;
      /** Storage buffer */
      static STORAGE = 128;
      static INDIRECT = 256;
      static QUERY_RESOLVE = 512;
      // Usage Flags
      static MAP_READ = 1;
      static MAP_WRITE = 2;
      static COPY_SRC = 4;
      static COPY_DST = 8;
      get [Symbol.toStringTag]() {
        return "Buffer";
      }
      /** The usage with which this buffer was created */
      usage;
      /** For index buffers, whether indices are 8, 16 or 32 bit. Note: uint8 indices are automatically converted to uint16 for WebGPU compatibility */
      indexType;
      /** "Time" of last update, can be used to check if redraw is needed */
      updateTimestamp;
      constructor(device, props) {
        const deducedProps = { ...props };
        if ((props.usage || 0) & _Buffer.INDEX && !props.indexType) {
          if (props.data instanceof Uint32Array) {
            deducedProps.indexType = "uint32";
          } else if (props.data instanceof Uint16Array) {
            deducedProps.indexType = "uint16";
          } else if (props.data instanceof Uint8Array) {
            deducedProps.indexType = "uint8";
          }
        }
        delete deducedProps.data;
        super(device, deducedProps, _Buffer.defaultProps);
        this.usage = deducedProps.usage || 0;
        this.indexType = deducedProps.indexType;
        this.updateTimestamp = device.incrementTimestamp();
      }
      /**
       * Create a copy of this Buffer with new byteLength, with same props but of the specified size.
       * @note Does not copy contents of the cloned Buffer.
       */
      clone(props) {
        return this.device.createBuffer({ ...this.props, ...props });
      }
      // PROTECTED METHODS (INTENDED FOR USE BY OTHER FRAMEWORK CODE ONLY)
      /** Max amount of debug data saved. Two vec4's */
      static DEBUG_DATA_MAX_LENGTH = 32;
      /** A partial CPU-side copy of the data in this buffer, for debugging purposes */
      debugData = new ArrayBuffer(0);
      /** This doesn't handle partial non-zero offset updates correctly */
      _setDebugData(data, _byteOffset, byteLength) {
        if (!this.device.props.debug) {
          return;
        }
        let arrayBufferView = null;
        let arrayBuffer;
        if (ArrayBuffer.isView(data)) {
          arrayBufferView = data;
          arrayBuffer = data.buffer;
        } else {
          arrayBuffer = data;
        }
        const debugDataLength = Math.min(data ? data.byteLength : byteLength, _Buffer.DEBUG_DATA_MAX_LENGTH);
        if (arrayBuffer === null) {
          this.debugData = new ArrayBuffer(debugDataLength);
        } else {
          const sourceByteOffset = Math.min(arrayBufferView?.byteOffset || 0, arrayBuffer.byteLength);
          const availableByteLength = Math.max(0, arrayBuffer.byteLength - sourceByteOffset);
          const copyByteLength = Math.min(debugDataLength, availableByteLength);
          this.debugData = new Uint8Array(arrayBuffer, sourceByteOffset, copyByteLength).slice().buffer;
        }
      }
      static defaultProps = {
        ...Resource.defaultProps,
        handle: void 0,
        usage: 0,
        // Buffer.COPY_DST | Buffer.COPY_SRC
        byteLength: 0,
        byteOffset: 0,
        data: null,
        indexType: "uint16",
        onMapped: void 0
      };
    };
  }
});

// ../node_modules/@luma.gl/core/dist/types.js
function getFloat16ArrayConstructor() {
  return NativeFloat16ArrayConstructor ?? Uint16Array;
}
function isFloat16ArrayConstructor(value) {
  return Boolean(NativeFloat16ArrayConstructor && value === NativeFloat16ArrayConstructor);
}
var NativeFloat16ArrayConstructor;
var init_types = __esm({
  "../node_modules/@luma.gl/core/dist/types.js"() {
    NativeFloat16ArrayConstructor = globalThis.Float16Array;
  }
});

// ../node_modules/@luma.gl/core/dist/shadertypes/data-types/decode-data-types.js
function getDataTypeInfo(type) {
  const normalized = type.includes("norm");
  const integer = !normalized && !type.startsWith("float");
  const signed = type.startsWith("s");
  const typeInfo = NORMALIZED_TYPE_MAP[type];
  const [signedType, primitiveType, byteLength] = typeInfo || ["uint8 ", "i32", 1];
  return {
    signedType,
    primitiveType,
    byteLength,
    normalized,
    integer,
    signed
  };
}
function getNormalizedDataType(signedDataType) {
  const dataType = signedDataType;
  switch (dataType) {
    case "uint8":
      return "unorm8";
    case "sint8":
      return "snorm8";
    case "uint16":
      return "unorm16";
    case "sint16":
      return "snorm16";
    default:
      return dataType;
  }
}
function alignTo(size, count) {
  switch (count) {
    case 1:
      return size;
    // Pad upwards to even multiple of 2
    case 2:
      return size + size % 2;
    // Pad upwards to even multiple of 2
    default:
      return size + (4 - size % 4) % 4;
  }
}
function getDataTypeFromTypedArray(arrayOrType) {
  const Constructor = ArrayBuffer.isView(arrayOrType) ? arrayOrType.constructor : arrayOrType;
  if (isFloat16ArrayConstructor(Constructor)) {
    return "float16";
  }
  if (Constructor === Uint8ClampedArray) {
    return "uint8";
  }
  const info = Object.values(NORMALIZED_TYPE_MAP).find((entry) => Constructor === entry[4]);
  if (!info) {
    throw new Error(Constructor.name);
  }
  return info[0];
}
function getDataType(arrayOrType) {
  return getDataTypeFromTypedArray(arrayOrType);
}
function getTypedArrayFromDataType(type) {
  if (type === "float16") {
    return getFloat16ArrayConstructor();
  }
  const typeInfo = NORMALIZED_TYPE_MAP[type];
  if (!typeInfo) {
    throw new Error(type);
  }
  const [, , , , Constructor] = typeInfo;
  return Constructor;
}
function getTypedArrayConstructor(type) {
  return getTypedArrayFromDataType(type);
}
var NORMALIZED_TYPE_MAP;
var init_decode_data_types = __esm({
  "../node_modules/@luma.gl/core/dist/shadertypes/data-types/decode-data-types.js"() {
    init_types();
    NORMALIZED_TYPE_MAP = {
      uint8: ["uint8", "u32", 1, false, Uint8Array],
      sint8: ["sint8", "i32", 1, false, Int8Array],
      unorm8: ["uint8", "f32", 1, true, Uint8Array],
      snorm8: ["sint8", "f32", 1, true, Int8Array],
      uint16: ["uint16", "u32", 2, false, Uint16Array],
      sint16: ["sint16", "i32", 2, false, Int16Array],
      unorm16: ["uint16", "u32", 2, true, Uint16Array],
      snorm16: ["sint16", "i32", 2, true, Int16Array],
      float16: ["float16", "f16", 2, false, Uint16Array],
      float32: ["float32", "f32", 4, false, Float32Array],
      uint32: ["uint32", "u32", 4, false, Uint32Array],
      sint32: ["sint32", "i32", 4, false, Int32Array]
    };
  }
});

// ../node_modules/@luma.gl/core/dist/shadertypes/data-types/data-type-decoder.js
var DataTypeDecoder, dataTypeDecoder;
var init_data_type_decoder = __esm({
  "../node_modules/@luma.gl/core/dist/shadertypes/data-types/data-type-decoder.js"() {
    init_decode_data_types();
    DataTypeDecoder = class {
      /**
       * Gets info about a data type constant (signed or normalized)
       * @returns underlying primitive / signed types, byte length, normalization, integer, signed flags
       */
      getDataTypeInfo(type) {
        return getDataTypeInfo(type);
      }
      /** Build a vertex format from a signed data type and a component */
      getNormalizedDataType(signedDataType) {
        return getNormalizedDataType(signedDataType);
      }
      /** Align offset to 1, 2 or 4 elements (4, 8 or 16 bytes) */
      alignTo(size, count) {
        return alignTo(size, count);
      }
      /** Returns the VariableShaderType that corresponds to a typed array */
      getDataType(arrayOrType) {
        return getDataType(arrayOrType);
      }
      /** Returns the TypedArray that corresponds to a shader data type */
      getTypedArrayConstructor(type) {
        return getTypedArrayConstructor(type);
      }
    };
    dataTypeDecoder = new DataTypeDecoder();
  }
});

// ../node_modules/@luma.gl/core/dist/shadertypes/vertex-types/vertex-format-decoder.js
function getVertexFormatDataTypeInfo(format, type) {
  try {
    return dataTypeDecoder.getDataTypeInfo(type);
  } catch {
    throw new Error(`Unsupported vertex format: ${format}`);
  }
}
function getVertexFormatComponents(format, componentString) {
  if (!componentString) {
    return 1;
  }
  const components = Number(componentString);
  if (components === 2 || components === 3 || components === 4) {
    return components;
  }
  throw new Error(`Unsupported vertex format: ${format}`);
}
function getWebGLOnlyVertexFormat(format, type, components) {
  if (components !== 3) {
    throw new Error(`Unsupported vertex format: ${format}`);
  }
  switch (type) {
    case "uint8":
    case "sint8":
    case "unorm8":
    case "snorm8":
    case "uint16":
    case "sint16":
    case "unorm16":
    case "snorm16":
      return `${type}x3-webgl`;
    default:
      throw new Error(`Unsupported vertex format: ${format}`);
  }
}
var VertexFormatDecoder, vertexFormatDecoder;
var init_vertex_format_decoder = __esm({
  "../node_modules/@luma.gl/core/dist/shadertypes/vertex-types/vertex-format-decoder.js"() {
    init_data_type_decoder();
    VertexFormatDecoder = class {
      /**
       * Decodes a vertex format, returning type, components, byte  length and flags (integer, signed, normalized)
       */
      getVertexFormatInfo(format) {
        if (format === "unorm10-10-10-2") {
          return {
            type: "unorm8",
            components: 4,
            byteLength: 4,
            integer: false,
            signed: false,
            normalized: true
          };
        }
        let normalizedFormat = format === "unorm8x4-bgra" ? "unorm8x4" : format;
        let webglOnly;
        if (normalizedFormat.endsWith("-webgl")) {
          normalizedFormat = normalizedFormat.slice(0, -"-webgl".length);
          webglOnly = true;
        }
        const formatParts = normalizedFormat.split("x");
        if (formatParts.length > 2) {
          throw new Error(`Unsupported vertex format: ${format}`);
        }
        const [typeString, componentString] = formatParts;
        const type = typeString;
        const components = getVertexFormatComponents(format, componentString);
        const decodedType = getVertexFormatDataTypeInfo(format, type);
        let expectedFormat;
        try {
          expectedFormat = webglOnly ? getWebGLOnlyVertexFormat(format, type, components) : this.makeVertexFormat(decodedType.signedType, components, decodedType.normalized);
        } catch {
          throw new Error(`Unsupported vertex format: ${format}`);
        }
        if (expectedFormat !== (webglOnly ? format : normalizedFormat)) {
          throw new Error(`Unsupported vertex format: ${format}`);
        }
        const result = {
          type,
          components,
          byteLength: decodedType.byteLength * components,
          integer: decodedType.integer,
          signed: decodedType.signed,
          normalized: decodedType.normalized
        };
        if (webglOnly) {
          result.webglOnly = true;
        }
        return result;
      }
      /** Build a vertex format from a signed data type and a component */
      makeVertexFormat(signedDataType, components, normalized) {
        const dataType = normalized ? dataTypeDecoder.getNormalizedDataType(signedDataType) : signedDataType;
        switch (dataType) {
          // Special cases for WebGL-only x3 formats that WebGPU does not support.
          case "unorm8":
            if (components === 1) {
              return "unorm8";
            }
            if (components === 3) {
              return "unorm8x3-webgl";
            }
            return `${dataType}x${components}`;
          case "snorm8":
            if (components === 1) {
              return "snorm8";
            }
            if (components === 3) {
              return "snorm8x3-webgl";
            }
            return `${dataType}x${components}`;
          case "uint8":
          case "sint8":
            if (components === 3) {
              throw new Error(`size: ${components}`);
            }
            return components === 1 ? dataType : `${dataType}x${components}`;
          case "uint16":
            if (components === 1) {
              return "uint16";
            }
            if (components === 3) {
              return "uint16x3-webgl";
            }
            return `${dataType}x${components}`;
          case "sint16":
            if (components === 1) {
              return "sint16";
            }
            if (components === 3) {
              return "sint16x3-webgl";
            }
            return `${dataType}x${components}`;
          case "unorm16":
            if (components === 1) {
              return "unorm16";
            }
            if (components === 3) {
              return "unorm16x3-webgl";
            }
            return `${dataType}x${components}`;
          case "snorm16":
            if (components === 1) {
              return "snorm16";
            }
            if (components === 3) {
              return "snorm16x3-webgl";
            }
            return `${dataType}x${components}`;
          case "float16":
            if (components === 3) {
              throw new Error(`size: ${components}`);
            }
            return components === 1 ? dataType : `${dataType}x${components}`;
          default:
            return components === 1 ? dataType : `${dataType}x${components}`;
        }
      }
      /** Get the vertex format for an attribute with TypedArray and size */
      getVertexFormatFromAttribute(typedArray, size, normalized) {
        if (!size || size > 4) {
          throw new Error(`size ${size}`);
        }
        const components = size;
        const signedDataType = dataTypeDecoder.getDataType(typedArray);
        return this.makeVertexFormat(signedDataType, components, normalized);
      }
      /**
       * Return a "default" vertex format for a certain shader data type
       * The simplest vertex format that matches the shader attribute's data type
       */
      getCompatibleVertexFormat(opts) {
        let vertexType;
        switch (opts.primitiveType) {
          case "f32":
            vertexType = "float32";
            break;
          case "i32":
            vertexType = "sint32";
            break;
          case "u32":
            vertexType = "uint32";
            break;
          case "f16":
            return opts.components <= 2 ? "float16x2" : "float16x4";
        }
        if (opts.components === 1) {
          return vertexType;
        }
        return `${vertexType}x${opts.components}`;
      }
    };
    vertexFormatDecoder = new VertexFormatDecoder();
  }
});

// ../node_modules/@luma.gl/core/dist/shadertypes/texture-types/texture-format-table.js
function getTextureFormatDefinition(format) {
  const info = TEXTURE_FORMAT_TABLE[format];
  if (!info) {
    throw new Error(`Unsupported texture format ${format}`);
  }
  return info;
}
function getTextureFormatTable() {
  return TEXTURE_FORMAT_TABLE;
}
var texture_compression_bc, texture_compression_astc, texture_compression_etc2, texture_compression_etc1_webgl, texture_compression_pvrtc_webgl, texture_compression_atc_webgl, float32_renderable, float16_renderable, rgb9e5ufloat_renderable, snorm8_renderable, norm16_webgl, norm16_renderable, snorm16_renderable, float32_filterable, float16_filterable, WEBGPU_CREATE, WEBGPU_RENDER, WEBGPU_FILTER, WEBGPU_BLEND, WEBGPU_STORE, WEBGPU_TIER_1_SHIFT, WEBGPU_CORE_SHIFT, WEBGPU_CREATE_RENDER, WEBGPU_CREATE_FILTER, WEBGPU_CREATE_RENDER_FILTER_BLEND, WEBGPU_CREATE_RENDER_STORE, WEBGPU_CREATE_FILTER_STORE, WEBGPU_CREATE_RENDER_FILTER_BLEND_STORE, WEBGPU_TIER_1_RENDER_BLEND_STORE, WEBGPU_TIER_1_RENDER_BLEND, WEBGPU_TIER_1_STORE, WEBGPU_TIER_1_ALL, WEBGPU_CORE_CREATE_RENDER_FILTER_BLEND, WEBGPU_CORE_STORE, TEXTURE_FORMAT_COLOR_DEPTH_TABLE, TEXTURE_FORMAT_COMPRESSED_TABLE, TEXTURE_FORMAT_TABLE;
var init_texture_format_table = __esm({
  "../node_modules/@luma.gl/core/dist/shadertypes/texture-types/texture-format-table.js"() {
    texture_compression_bc = "texture-compression-bc";
    texture_compression_astc = "texture-compression-astc";
    texture_compression_etc2 = "texture-compression-etc2";
    texture_compression_etc1_webgl = "texture-compression-etc1-webgl";
    texture_compression_pvrtc_webgl = "texture-compression-pvrtc-webgl";
    texture_compression_atc_webgl = "texture-compression-atc-webgl";
    float32_renderable = "float32-renderable-webgl";
    float16_renderable = "float16-renderable-webgl";
    rgb9e5ufloat_renderable = "rgb9e5ufloat-renderable-webgl";
    snorm8_renderable = "snorm8-renderable-webgl";
    norm16_webgl = "norm16-webgl";
    norm16_renderable = "norm16-renderable-webgl";
    snorm16_renderable = "snorm16-renderable-webgl";
    float32_filterable = "float32-filterable";
    float16_filterable = "float16-filterable-webgl";
    WEBGPU_CREATE = 1;
    WEBGPU_RENDER = 2;
    WEBGPU_FILTER = 4;
    WEBGPU_BLEND = 8;
    WEBGPU_STORE = 16;
    WEBGPU_TIER_1_SHIFT = 5;
    WEBGPU_CORE_SHIFT = 10;
    WEBGPU_CREATE_RENDER = WEBGPU_CREATE | WEBGPU_RENDER;
    WEBGPU_CREATE_FILTER = WEBGPU_CREATE | WEBGPU_FILTER;
    WEBGPU_CREATE_RENDER_FILTER_BLEND = WEBGPU_CREATE | WEBGPU_RENDER | WEBGPU_FILTER | WEBGPU_BLEND;
    WEBGPU_CREATE_RENDER_STORE = WEBGPU_CREATE | WEBGPU_RENDER | WEBGPU_STORE;
    WEBGPU_CREATE_FILTER_STORE = WEBGPU_CREATE | WEBGPU_FILTER | WEBGPU_STORE;
    WEBGPU_CREATE_RENDER_FILTER_BLEND_STORE = WEBGPU_CREATE_RENDER_FILTER_BLEND | WEBGPU_STORE;
    WEBGPU_TIER_1_RENDER_BLEND_STORE = (WEBGPU_RENDER | WEBGPU_BLEND | WEBGPU_STORE) << WEBGPU_TIER_1_SHIFT;
    WEBGPU_TIER_1_RENDER_BLEND = (WEBGPU_RENDER | WEBGPU_BLEND) << WEBGPU_TIER_1_SHIFT;
    WEBGPU_TIER_1_STORE = WEBGPU_STORE << WEBGPU_TIER_1_SHIFT;
    WEBGPU_TIER_1_ALL = WEBGPU_CREATE_RENDER_FILTER_BLEND_STORE << WEBGPU_TIER_1_SHIFT;
    WEBGPU_CORE_CREATE_RENDER_FILTER_BLEND = WEBGPU_CREATE_RENDER_FILTER_BLEND << WEBGPU_CORE_SHIFT;
    WEBGPU_CORE_STORE = WEBGPU_STORE << WEBGPU_CORE_SHIFT;
    TEXTURE_FORMAT_COLOR_DEPTH_TABLE = {
      // 8-bit formats
      "r8unorm": { webgpu: WEBGPU_CREATE_RENDER_FILTER_BLEND | WEBGPU_TIER_1_STORE },
      "rg8unorm": { webgpu: WEBGPU_CREATE_RENDER_FILTER_BLEND | WEBGPU_TIER_1_STORE },
      "rgb8unorm-webgl": {},
      "rgba8unorm": { webgpu: WEBGPU_CREATE_RENDER_FILTER_BLEND_STORE },
      "rgba8unorm-srgb": { webgpu: WEBGPU_CREATE_RENDER_FILTER_BLEND },
      "r8snorm": { render: snorm8_renderable, webgpu: WEBGPU_CREATE_FILTER | WEBGPU_TIER_1_RENDER_BLEND_STORE },
      "rg8snorm": { render: snorm8_renderable, webgpu: WEBGPU_CREATE_FILTER | WEBGPU_TIER_1_RENDER_BLEND_STORE },
      "rgb8snorm-webgl": {},
      "rgba8snorm": { render: snorm8_renderable, webgpu: WEBGPU_CREATE_FILTER_STORE | WEBGPU_TIER_1_RENDER_BLEND },
      "r8uint": { webgpu: WEBGPU_CREATE_RENDER | WEBGPU_TIER_1_STORE },
      "rg8uint": { webgpu: WEBGPU_CREATE_RENDER | WEBGPU_TIER_1_STORE },
      "rgba8uint": { webgpu: WEBGPU_CREATE_RENDER_STORE },
      "r8sint": { webgpu: WEBGPU_CREATE_RENDER | WEBGPU_TIER_1_STORE },
      "rg8sint": { webgpu: WEBGPU_CREATE_RENDER | WEBGPU_TIER_1_STORE },
      "rgba8sint": { webgpu: WEBGPU_CREATE_RENDER_STORE },
      "bgra8unorm": { webgpu: WEBGPU_CREATE_RENDER_FILTER_BLEND },
      "bgra8unorm-srgb": { webgpu: WEBGPU_CORE_CREATE_RENDER_FILTER_BLEND },
      "r16unorm": { f: norm16_webgl, render: norm16_renderable, webgpu: WEBGPU_TIER_1_ALL },
      "rg16unorm": { f: norm16_webgl, render: norm16_renderable, webgpu: WEBGPU_TIER_1_ALL },
      "rgb16unorm-webgl": { f: norm16_webgl, render: false },
      // rgb not renderable
      "rgba16unorm": { f: norm16_webgl, render: norm16_renderable, webgpu: WEBGPU_TIER_1_ALL },
      "r16snorm": { f: norm16_webgl, render: snorm16_renderable, webgpu: WEBGPU_TIER_1_ALL },
      "rg16snorm": { f: norm16_webgl, render: snorm16_renderable, webgpu: WEBGPU_TIER_1_ALL },
      "rgb16snorm-webgl": { f: norm16_webgl, render: false },
      // rgb not renderable
      "rgba16snorm": { f: norm16_webgl, render: snorm16_renderable, webgpu: WEBGPU_TIER_1_ALL },
      "r16uint": { webgpu: WEBGPU_CREATE_RENDER | WEBGPU_TIER_1_STORE },
      "rg16uint": { webgpu: WEBGPU_CREATE_RENDER | WEBGPU_TIER_1_STORE },
      "rgba16uint": { webgpu: WEBGPU_CREATE_RENDER_STORE },
      "r16sint": { webgpu: WEBGPU_CREATE_RENDER | WEBGPU_TIER_1_STORE },
      "rg16sint": { webgpu: WEBGPU_CREATE_RENDER | WEBGPU_TIER_1_STORE },
      "rgba16sint": { webgpu: WEBGPU_CREATE_RENDER_STORE },
      "r16float": { render: float16_renderable, filter: "float16-filterable-webgl", webgpu: WEBGPU_CREATE_RENDER_FILTER_BLEND | WEBGPU_TIER_1_STORE },
      "rg16float": { render: float16_renderable, filter: float16_filterable, webgpu: WEBGPU_CREATE_RENDER_FILTER_BLEND | WEBGPU_TIER_1_STORE },
      "rgba16float": { render: float16_renderable, filter: float16_filterable, webgpu: WEBGPU_CREATE_RENDER_FILTER_BLEND_STORE },
      "r32uint": { webgpu: WEBGPU_CREATE_RENDER_STORE },
      "rg32uint": { webgpu: WEBGPU_CREATE_RENDER | WEBGPU_CORE_STORE },
      "rgba32uint": { webgpu: WEBGPU_CREATE_RENDER_STORE },
      "r32sint": { webgpu: WEBGPU_CREATE_RENDER_STORE },
      "rg32sint": { webgpu: WEBGPU_CREATE_RENDER | WEBGPU_CORE_STORE },
      "rgba32sint": { webgpu: WEBGPU_CREATE_RENDER_STORE },
      "r32float": { render: float32_renderable, filter: float32_filterable, webgpu: WEBGPU_CREATE_RENDER_STORE },
      "rg32float": { render: false, filter: float32_filterable, webgpu: WEBGPU_CREATE_RENDER | WEBGPU_CORE_STORE },
      "rgb32float-webgl": { render: float32_renderable, filter: float32_filterable },
      "rgba32float": { render: float32_renderable, filter: float32_filterable, webgpu: WEBGPU_CREATE_RENDER_STORE },
      // Packed 16-bit formats
      "rgba4unorm-webgl": { channels: "rgba", bitsPerChannel: [4, 4, 4, 4], packed: true },
      "rgb565unorm-webgl": { channels: "rgb", bitsPerChannel: [5, 6, 5, 0], packed: true },
      "rgb5a1unorm-webgl": { channels: "rgba", bitsPerChannel: [5, 5, 5, 1], packed: true },
      // Packed 32 bit formats
      "rgb9e5ufloat": { channels: "rgb", packed: true, render: rgb9e5ufloat_renderable, webgpu: WEBGPU_CREATE_FILTER },
      "rg11b10ufloat": { channels: "rgb", bitsPerChannel: [11, 11, 10, 0], packed: true, p: 1, render: float32_renderable, webgpu: WEBGPU_CREATE_FILTER | WEBGPU_TIER_1_STORE },
      "rgb10a2unorm": { channels: "rgba", bitsPerChannel: [10, 10, 10, 2], packed: true, p: 1, webgpu: WEBGPU_CREATE_RENDER_FILTER_BLEND | WEBGPU_TIER_1_STORE },
      "rgb10a2uint": { channels: "rgba", bitsPerChannel: [10, 10, 10, 2], packed: true, p: 1, webgpu: WEBGPU_CREATE_RENDER | WEBGPU_TIER_1_STORE },
      // Depth/stencil Formats
      // Depth and stencil formats
      stencil8: { attachment: "stencil", bitsPerChannel: [8, 0, 0, 0], dataType: "uint8", webgpu: WEBGPU_CREATE_RENDER },
      "depth16unorm": { attachment: "depth", bitsPerChannel: [16, 0, 0, 0], dataType: "uint16", webgpu: WEBGPU_CREATE_RENDER },
      "depth24plus": { attachment: "depth", bitsPerChannel: [24, 0, 0, 0], dataType: "uint32", webgpu: WEBGPU_CREATE_RENDER },
      "depth32float": { attachment: "depth", bitsPerChannel: [32, 0, 0, 0], dataType: "float32", webgpu: WEBGPU_CREATE_RENDER },
      // The depth component of the "depth24plus" and "depth24plus-stencil8" formats may be implemented as either a 24-bit depth value or a "depth32float" value.
      "depth24plus-stencil8": { attachment: "depth-stencil", bitsPerChannel: [24, 8, 0, 0], packed: true, webgpu: WEBGPU_CREATE_RENDER },
      // "depth32float-stencil8" feature
      "depth32float-stencil8": { attachment: "depth-stencil", bitsPerChannel: [32, 8, 0, 0], packed: true, f: "depth32float-stencil8", webgpu: WEBGPU_CREATE_RENDER }
    };
    TEXTURE_FORMAT_COMPRESSED_TABLE = {
      // BC compressed formats: check device.features.has("texture-compression-bc");
      "bc1-rgb-unorm-webgl": { f: texture_compression_bc },
      "bc1-rgb-unorm-srgb-webgl": { f: texture_compression_bc },
      "bc1-rgba-unorm": { f: texture_compression_bc },
      "bc1-rgba-unorm-srgb": { f: texture_compression_bc },
      "bc2-rgba-unorm": { f: texture_compression_bc },
      "bc2-rgba-unorm-srgb": { f: texture_compression_bc },
      "bc3-rgba-unorm": { f: texture_compression_bc },
      "bc3-rgba-unorm-srgb": { f: texture_compression_bc },
      "bc4-r-unorm": { f: texture_compression_bc },
      "bc4-r-snorm": { f: texture_compression_bc },
      "bc5-rg-unorm": { f: texture_compression_bc },
      "bc5-rg-snorm": { f: texture_compression_bc },
      "bc6h-rgb-ufloat": { f: texture_compression_bc },
      "bc6h-rgb-float": { f: texture_compression_bc },
      "bc7-rgba-unorm": { f: texture_compression_bc },
      "bc7-rgba-unorm-srgb": { f: texture_compression_bc },
      // WEBGL_compressed_texture_etc: device.features.has("texture-compression-etc2")
      // Note: Supposedly guaranteed availability compressed formats in WebGL2, but through CPU decompression
      "etc2-rgb8unorm": { f: texture_compression_etc2 },
      "etc2-rgb8unorm-srgb": { f: texture_compression_etc2 },
      "etc2-rgb8a1unorm": { f: texture_compression_etc2 },
      "etc2-rgb8a1unorm-srgb": { f: texture_compression_etc2 },
      "etc2-rgba8unorm": { f: texture_compression_etc2 },
      "etc2-rgba8unorm-srgb": { f: texture_compression_etc2 },
      "eac-r11unorm": { f: texture_compression_etc2 },
      "eac-r11snorm": { f: texture_compression_etc2 },
      "eac-rg11unorm": { f: texture_compression_etc2 },
      "eac-rg11snorm": { f: texture_compression_etc2 },
      // X_ASTC compressed formats: device.features.has("texture-compression-astc")
      "astc-4x4-unorm": { f: texture_compression_astc },
      "astc-4x4-unorm-srgb": { f: texture_compression_astc },
      "astc-5x4-unorm": { f: texture_compression_astc },
      "astc-5x4-unorm-srgb": { f: texture_compression_astc },
      "astc-5x5-unorm": { f: texture_compression_astc },
      "astc-5x5-unorm-srgb": { f: texture_compression_astc },
      "astc-6x5-unorm": { f: texture_compression_astc },
      "astc-6x5-unorm-srgb": { f: texture_compression_astc },
      "astc-6x6-unorm": { f: texture_compression_astc },
      "astc-6x6-unorm-srgb": { f: texture_compression_astc },
      "astc-8x5-unorm": { f: texture_compression_astc },
      "astc-8x5-unorm-srgb": { f: texture_compression_astc },
      "astc-8x6-unorm": { f: texture_compression_astc },
      "astc-8x6-unorm-srgb": { f: texture_compression_astc },
      "astc-8x8-unorm": { f: texture_compression_astc },
      "astc-8x8-unorm-srgb": { f: texture_compression_astc },
      "astc-10x5-unorm": { f: texture_compression_astc },
      "astc-10x5-unorm-srgb": { f: texture_compression_astc },
      "astc-10x6-unorm": { f: texture_compression_astc },
      "astc-10x6-unorm-srgb": { f: texture_compression_astc },
      "astc-10x8-unorm": { f: texture_compression_astc },
      "astc-10x8-unorm-srgb": { f: texture_compression_astc },
      "astc-10x10-unorm": { f: texture_compression_astc },
      "astc-10x10-unorm-srgb": { f: texture_compression_astc },
      "astc-12x10-unorm": { f: texture_compression_astc },
      "astc-12x10-unorm-srgb": { f: texture_compression_astc },
      "astc-12x12-unorm": { f: texture_compression_astc },
      "astc-12x12-unorm-srgb": { f: texture_compression_astc },
      // WEBGL_compressed_texture_pvrtc
      "pvrtc-rgb4unorm-webgl": { f: texture_compression_pvrtc_webgl },
      "pvrtc-rgba4unorm-webgl": { f: texture_compression_pvrtc_webgl },
      "pvrtc-rgb2unorm-webgl": { f: texture_compression_pvrtc_webgl },
      "pvrtc-rgba2unorm-webgl": { f: texture_compression_pvrtc_webgl },
      // WEBGL_compressed_texture_etc1
      "etc1-rbg-unorm-webgl": { f: texture_compression_etc1_webgl },
      // WEBGL_compressed_texture_atc
      "atc-rgb-unorm-webgl": { f: texture_compression_atc_webgl },
      "atc-rgba-unorm-webgl": { f: texture_compression_atc_webgl },
      "atc-rgbai-unorm-webgl": { f: texture_compression_atc_webgl }
    };
    TEXTURE_FORMAT_TABLE = {
      ...TEXTURE_FORMAT_COLOR_DEPTH_TABLE,
      ...TEXTURE_FORMAT_COMPRESSED_TABLE
    };
  }
});

// ../node_modules/@luma.gl/core/dist/shadertypes/texture-types/texture-format-decoder.js
function computeTextureMemoryLayout({ format, width, height, depth, byteAlignment }) {
  const formatInfo = textureFormatDecoder.getInfo(format);
  const { bytesPerPixel, bytesPerBlock = bytesPerPixel, blockWidth = 1, blockHeight = 1, compressed = false } = formatInfo;
  const blockColumns = compressed ? Math.ceil(width / blockWidth) : width;
  const blockRows = compressed ? Math.ceil(height / blockHeight) : height;
  const unpaddedBytesPerRow = blockColumns * bytesPerBlock;
  const bytesPerRow = Math.ceil(unpaddedBytesPerRow / byteAlignment) * byteAlignment;
  const rowsPerImage = blockRows;
  const byteLength = bytesPerRow * rowsPerImage * depth;
  return {
    bytesPerPixel,
    bytesPerRow,
    rowsPerImage,
    depthOrArrayLayers: depth,
    bytesPerImage: bytesPerRow * rowsPerImage,
    byteLength
  };
}
function getTextureFormatCapabilities(format) {
  const info = getTextureFormatDefinition(format);
  const formatCapabilities = {
    format,
    create: info.f ?? true,
    render: info.render ?? true,
    filter: info.filter ?? true,
    blend: info.blend ?? true,
    store: info.store ?? true
  };
  const formatInfo = getTextureFormatInfo(format);
  const isDepthStencil = format.startsWith("depth") || format.startsWith("stencil");
  const isSigned = formatInfo?.signed;
  const isInteger = formatInfo?.integer;
  const isWebGLSpecific = formatInfo?.webgl;
  const isCompressed = Boolean(formatInfo?.compressed);
  formatCapabilities.render &&= !isDepthStencil && !isCompressed;
  formatCapabilities.filter &&= !isDepthStencil && !isSigned && !isInteger && !isWebGLSpecific;
  return formatCapabilities;
}
function getTextureFormatInfo(format) {
  let formatInfo = getTextureFormatInfoUsingTable(format);
  if (textureFormatDecoder.isCompressed(format)) {
    formatInfo.channels = "rgb";
    formatInfo.components = 3;
    formatInfo.bytesPerPixel = 1;
    formatInfo.srgb = false;
    formatInfo.compressed = true;
    formatInfo.bytesPerBlock = getCompressedTextureBlockByteLength(format);
    const blockSize = getCompressedTextureBlockSize(format);
    if (blockSize) {
      formatInfo.blockWidth = blockSize.blockWidth;
      formatInfo.blockHeight = blockSize.blockHeight;
    }
  }
  const matches = !formatInfo.packed ? RGB_FORMAT_REGEX.exec(format) : null;
  if (matches) {
    const [, channels, length, type, srgb, suffix] = matches;
    const dataType = `${type}${length}`;
    const decodedType = dataTypeDecoder.getDataTypeInfo(dataType);
    const bits = decodedType.byteLength * 8;
    const components = channels?.length ?? 1;
    const bitsPerChannel = [
      bits,
      components >= 2 ? bits : 0,
      components >= 3 ? bits : 0,
      components >= 4 ? bits : 0
    ];
    formatInfo = {
      format,
      attachment: formatInfo.attachment,
      dataType: decodedType.signedType,
      components,
      channels,
      integer: decodedType.integer,
      signed: decodedType.signed,
      normalized: decodedType.normalized,
      bitsPerChannel,
      bytesPerPixel: decodedType.byteLength * components,
      packed: formatInfo.packed,
      srgb: formatInfo.srgb
    };
    if (suffix === "-webgl") {
      formatInfo.webgl = true;
    }
    if (srgb === "-srgb") {
      formatInfo.srgb = true;
    }
  }
  if (format.endsWith("-webgl")) {
    formatInfo.webgl = true;
  }
  if (format.endsWith("-srgb")) {
    formatInfo.srgb = true;
  }
  return formatInfo;
}
function getTextureFormatInfoUsingTable(format) {
  const info = { ...getTextureFormatDefinition(format) };
  const bytesPerPixel = info.bytesPerPixel || 1;
  const bitsPerChannel = info.bitsPerChannel || [8, 8, 8, 8];
  delete info.bitsPerChannel;
  delete info.bytesPerPixel;
  delete info.f;
  delete info.render;
  delete info.filter;
  delete info.blend;
  delete info.store;
  delete info.webgpu;
  const formatInfo = {
    ...info,
    format,
    attachment: info.attachment || "color",
    channels: info.channels || "r",
    components: info.components || info.channels?.length || 1,
    bytesPerPixel,
    bitsPerChannel,
    dataType: info.dataType || "uint8",
    srgb: info.srgb ?? false,
    packed: info.packed ?? false,
    webgl: info.webgl ?? false,
    integer: info.integer ?? false,
    signed: info.signed ?? false,
    normalized: info.normalized ?? false,
    compressed: info.compressed ?? false
  };
  return formatInfo;
}
function getCompressedTextureBlockSize(format) {
  const REGEX = /.*-(\d+)x(\d+)-.*/;
  const matches = REGEX.exec(format);
  if (matches) {
    const [, blockWidth, blockHeight] = matches;
    return { blockWidth: Number(blockWidth), blockHeight: Number(blockHeight) };
  }
  if (format.startsWith("bc") || format.startsWith("etc1") || format.startsWith("etc2") || format.startsWith("eac") || format.startsWith("atc")) {
    return { blockWidth: 4, blockHeight: 4 };
  }
  if (format.startsWith("pvrtc-rgb4") || format.startsWith("pvrtc-rgba4")) {
    return { blockWidth: 4, blockHeight: 4 };
  }
  if (format.startsWith("pvrtc-rgb2") || format.startsWith("pvrtc-rgba2")) {
    return { blockWidth: 8, blockHeight: 4 };
  }
  return null;
}
function getCompressedTextureBlockByteLength(format) {
  if (format.startsWith("bc1") || format.startsWith("bc4") || format.startsWith("etc1") || format.startsWith("etc2-rgb8") || format.startsWith("etc2-rgb8a1") || format.startsWith("eac-r11") || format === "atc-rgb-unorm-webgl") {
    return 8;
  }
  if (format.startsWith("bc2") || format.startsWith("bc3") || format.startsWith("bc5") || format.startsWith("bc6h") || format.startsWith("bc7") || format.startsWith("etc2-rgba8") || format.startsWith("eac-rg11") || format.startsWith("astc") || format === "atc-rgba-unorm-webgl" || format === "atc-rgbai-unorm-webgl") {
    return 16;
  }
  if (format.startsWith("pvrtc")) {
    return 8;
  }
  return 16;
}
var RGB_FORMAT_REGEX, COLOR_FORMAT_PREFIXES, DEPTH_FORMAT_PREFIXES, WEBGPU_CREATE_FILTER2, COMPRESSED_TEXTURE_FORMAT_PREFIXES, TextureFormatDecoder, textureFormatDecoder;
var init_texture_format_decoder = __esm({
  "../node_modules/@luma.gl/core/dist/shadertypes/texture-types/texture-format-decoder.js"() {
    init_data_type_decoder();
    init_texture_format_table();
    RGB_FORMAT_REGEX = /^(r|rg|rgb|rgba|bgra)([0-9]*)([a-z]*)(-srgb)?(-webgl)?$/;
    COLOR_FORMAT_PREFIXES = ["rgb", "rgba", "bgra"];
    DEPTH_FORMAT_PREFIXES = ["depth", "stencil"];
    WEBGPU_CREATE_FILTER2 = 1 | 4;
    COMPRESSED_TEXTURE_FORMAT_PREFIXES = [
      "bc1",
      "bc2",
      "bc3",
      "bc4",
      "bc5",
      "bc6",
      "bc7",
      "etc1",
      "etc2",
      "eac",
      "atc",
      "astc",
      "pvrtc"
    ];
    TextureFormatDecoder = class {
      /** Checks if a texture format is color */
      isColor(format) {
        return COLOR_FORMAT_PREFIXES.some((prefix) => format.startsWith(prefix));
      }
      /** Checks if a texture format is depth or stencil */
      isDepthStencil(format) {
        return DEPTH_FORMAT_PREFIXES.some((prefix) => format.startsWith(prefix));
      }
      /** Checks if a texture format is compressed */
      isCompressed(format) {
        return COMPRESSED_TEXTURE_FORMAT_PREFIXES.some((prefix) => format.startsWith(prefix));
      }
      /** Returns information about a texture format, e.g. attachment type, components, byte length and flags (integer, signed, normalized) */
      getInfo(format) {
        return getTextureFormatInfo(format);
      }
      /**  "static" capabilities of a texture format. @note Needs to be adjusted against current device */
      getCapabilities(format) {
        return getTextureFormatCapabilities(format);
      }
      /** Returns the compact WebGPU capability mask stored in the canonical format table. */
      getWebGPUCapabilities(format) {
        const definition = getTextureFormatDefinition(format);
        if (definition.webgpu !== void 0) {
          return definition.webgpu;
        }
        return this.isCompressed(format) && !format.endsWith("-webgl") ? WEBGPU_CREATE_FILTER2 : 0;
      }
      /** Computes the memory layout for a texture, in particular including row byte alignment */
      computeMemoryLayout(opts) {
        return computeTextureMemoryLayout(opts);
      }
    };
    textureFormatDecoder = new TextureFormatDecoder();
  }
});

// ../node_modules/@luma.gl/core/dist/shadertypes/image-types/image-types.js
function isExternalImage(data) {
  return typeof ImageData !== "undefined" && data instanceof ImageData || typeof ImageBitmap !== "undefined" && data instanceof ImageBitmap || typeof HTMLImageElement !== "undefined" && data instanceof HTMLImageElement || typeof HTMLVideoElement !== "undefined" && data instanceof HTMLVideoElement || typeof VideoFrame !== "undefined" && data instanceof VideoFrame || typeof HTMLCanvasElement !== "undefined" && data instanceof HTMLCanvasElement || typeof OffscreenCanvas !== "undefined" && data instanceof OffscreenCanvas;
}
function getExternalImageSize(data) {
  if (typeof ImageData !== "undefined" && data instanceof ImageData || typeof ImageBitmap !== "undefined" && data instanceof ImageBitmap || typeof HTMLCanvasElement !== "undefined" && data instanceof HTMLCanvasElement || typeof OffscreenCanvas !== "undefined" && data instanceof OffscreenCanvas) {
    return { width: data.width, height: data.height };
  }
  if (typeof HTMLImageElement !== "undefined" && data instanceof HTMLImageElement) {
    return { width: data.naturalWidth, height: data.naturalHeight };
  }
  if (typeof HTMLVideoElement !== "undefined" && data instanceof HTMLVideoElement) {
    return { width: data.videoWidth, height: data.videoHeight };
  }
  if (typeof VideoFrame !== "undefined" && data instanceof VideoFrame) {
    return { width: data.displayWidth, height: data.displayHeight };
  }
  throw new Error("Unknown image type");
}
var init_image_types = __esm({
  "../node_modules/@luma.gl/core/dist/shadertypes/image-types/image-types.js"() {
  }
});

// ../node_modules/@luma.gl/core/dist/adapter/device.js
function formatErrorLogArguments(context, args) {
  const formattedContext = formatErrorLogValue(context);
  const formattedArgs = args.map(formatErrorLogValue).filter((arg) => arg !== void 0);
  return [formattedContext, ...formattedArgs].filter((arg) => arg !== void 0);
}
function formatErrorLogValue(value) {
  if (value === void 0) {
    return void 0;
  }
  if (value === null || typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
    return value;
  }
  if (value instanceof Error) {
    return value.message;
  }
  if (Array.isArray(value)) {
    return value.map(formatErrorLogValue);
  }
  if (typeof value === "object") {
    if (hasCustomToString(value)) {
      const stringValue = String(value);
      if (stringValue !== "[object Object]") {
        return stringValue;
      }
    }
    if (looksLikeGPUCompilationMessage(value)) {
      return formatGPUCompilationMessage(value);
    }
    return value.constructor?.name || "Object";
  }
  return String(value);
}
function hasCustomToString(value) {
  return "toString" in value && typeof value.toString === "function" && value.toString !== Object.prototype.toString;
}
function looksLikeGPUCompilationMessage(value) {
  return "message" in value && "type" in value;
}
function formatGPUCompilationMessage(value) {
  const type = typeof value.type === "string" ? value.type : "message";
  const message = typeof value.message === "string" ? value.message : "";
  const lineNum = typeof value.lineNum === "number" ? value.lineNum : null;
  const linePos = typeof value.linePos === "number" ? value.linePos : null;
  const location = lineNum !== null && linePos !== null ? ` @ ${lineNum}:${linePos}` : lineNum !== null ? ` @ ${lineNum}` : "";
  return `${type}${location}: ${message}`.trim();
}
function isHTMLInCanvasSupported() {
  if (typeof HTMLCanvasElement === "undefined") {
    return false;
  }
  const canvasPrototype = HTMLCanvasElement.prototype;
  return "layoutSubtree" in canvasPrototype && typeof canvasPrototype.requestPaint === "function";
}
var DeviceFeatures, Device;
var init_device = __esm({
  "../node_modules/@luma.gl/core/dist/adapter/device.js"() {
    init_stats_manager();
    init_log();
    init_uid();
    init_buffer();
    init_vertex_format_decoder();
    init_texture_format_decoder();
    init_image_types();
    init_texture_format_table();
    init_device_defaults();
    DeviceFeatures = class {
      features;
      disabledFeatures;
      constructor(features = [], disabledFeatures) {
        this.features = new Set(features);
        this.disabledFeatures = disabledFeatures || {};
      }
      *[Symbol.iterator]() {
        yield* this.features;
      }
      has(feature) {
        return !this.disabledFeatures?.[feature] && this.features.has(feature);
      }
    };
    Device = class _Device {
      static defaultProps = { ...DEVICE_DEFAULT_PROPS };
      get [Symbol.toStringTag]() {
        return "Device";
      }
      toString() {
        return `Device(${this.id})`;
      }
      /** Compact serialization for assertion diffs and structured debug logs. */
      toJSON() {
        return this.toString();
      }
      /** id of this device, primarily for debugging */
      id;
      /** A copy of the device props  */
      props;
      /** Available for the application to store data on the device */
      userData = {};
      /** stats */
      statsManager = lumaStats;
      /** Internal per-device factory storage */
      _factories = {};
      /** An abstract timestamp used for change tracking */
      timestamp = 0;
      /** True if this device has been reused during device creation (app has multiple references) */
      _reused = false;
      /** Used by other luma.gl modules to store data on the device */
      _moduleData = {};
      /** WGSL language extensions exposed by the browser. These are discovered, not requested. */
      wgslLanguageFeatures = /* @__PURE__ */ new Set();
      _textureCaps = {};
      /** Internal timestamp query set used when GPU timing collection is enabled for this device. */
      _debugGPUTimeQuery = null;
      constructor(props) {
        this.props = { ..._Device.defaultProps, ...props };
        this.id = this.props.id || uid(this[Symbol.toStringTag].toLowerCase());
      }
      // TODO - just expose the shadertypes decoders?
      getVertexFormatInfo(format) {
        return vertexFormatDecoder.getVertexFormatInfo(format);
      }
      isVertexFormatSupported(format) {
        return true;
      }
      /** Returns information about a texture format, such as data type, channels, bits per channel, compression etc */
      getTextureFormatInfo(format) {
        return textureFormatDecoder.getInfo(format);
      }
      /** Determines what operations are supported on a texture format on this particular device (checks against supported device features) */
      getTextureFormatCapabilities(format) {
        let textureCaps = this._textureCaps[format];
        if (!textureCaps) {
          const capabilities = this._getDeviceTextureFormatCapabilities(format);
          textureCaps = this._getDeviceSpecificTextureFormatCapabilities(capabilities);
          this._textureCaps[format] = textureCaps;
        }
        return textureCaps;
      }
      /** Calculates the number of mip levels for a texture of width, height and in case of 3d textures only, depth */
      getMipLevelCount(width, height, depth3d = 1) {
        const maxSize = Math.max(width, height, depth3d);
        return 1 + Math.floor(Math.log2(maxSize));
      }
      /** Check if data is an external image */
      isExternalImage(data) {
        return isExternalImage(data);
      }
      /** Get the size of an external image */
      getExternalImageSize(data) {
        return getExternalImageSize(data);
      }
      /** Check if device supports a specific texture format (creation and `nearest` sampling) */
      isTextureFormatSupported(format) {
        return this.getTextureFormatCapabilities(format).create;
      }
      /** Check if linear filtering (sampler interpolation) is supported for a specific texture format */
      isTextureFormatFilterable(format) {
        return this.getTextureFormatCapabilities(format).filter;
      }
      /** Check if device supports rendering to a framebuffer color attachment of a specific texture format */
      isTextureFormatRenderable(format) {
        return this.getTextureFormatCapabilities(format).render;
      }
      /** Check if a specific texture format is GPU compressed */
      isTextureFormatCompressed(format) {
        return textureFormatDecoder.isCompressed(format);
      }
      /** Returns the compressed texture formats that can be created and sampled on this device */
      getSupportedCompressedTextureFormats() {
        const supportedFormats = [];
        for (const format of Object.keys(getTextureFormatTable())) {
          if (this.isTextureFormatCompressed(format) && this.isTextureFormatSupported(format)) {
            supportedFormats.push(format);
          }
        }
        return supportedFormats;
      }
      // DEBUG METHODS
      pushDebugGroup(groupLabel) {
        this.commandEncoder.pushDebugGroup(groupLabel);
      }
      popDebugGroup() {
        this.commandEncoder?.popDebugGroup();
      }
      insertDebugMarker(markerLabel) {
        this.commandEncoder?.insertDebugMarker(markerLabel);
      }
      /**
       * Trigger device loss.
       * @returns `true` if context loss could actually be triggered.
       * @note primarily intended for testing how application reacts to device loss
       */
      loseDevice() {
        return false;
      }
      /** A monotonic counter for tracking buffer and texture updates */
      incrementTimestamp() {
        return this.timestamp++;
      }
      /**
       * Reports Device errors in a way that optimizes for developer experience / debugging.
       * - Logs so that the console error links directly to the source code that generated the error.
       * - Includes the object that reported the error in the log message, even if the error is asynchronous.
       *
       * Conventions when calling reportError():
       * - Always call the returned function - to ensure error is logged, at the error site
       * - Follow with a call to device.debug() - to ensure that the debugger breaks at the error site
       *
       * @param error - the error to report. If needed, just create a new Error object with the appropriate message.
       * @param context - pass `this` as context, otherwise it may not be available in the debugger for async errors.
       * @returns the logger function returned by device.props.onError() so that it can be called from the error site.
       *
       * @example
       *   device.reportError(new Error(...), this)();
       *   device.debug();
       */
      reportError(error, context, ...args) {
        const isHandled = this.props.onError(error, context);
        if (!isHandled) {
          const logArguments = formatErrorLogArguments(context, args);
          return log.error(this.type === "webgl" ? "%cWebGL" : "%cWebGPU", "color: white; background: red; padding: 2px 6px; border-radius: 3px;", error.message, ...logArguments);
        }
        return () => {
        };
      }
      /** Break in the debugger - if device.props.debug is true */
      debug() {
        if (this.props.debug) {
          debugger;
        } else {
          const message = `'Type luma.log.set({debug: true}) in console to enable debug breakpoints',
or create a device with the 'debug: true' prop.`;
          log.once(0, message)();
        }
      }
      /** Returns the default / primary canvas context. Throws an error if no canvas context is available (a WebGPU compute device) */
      getDefaultCanvasContext() {
        if (!this.canvasContext) {
          throw new Error("Device has no default CanvasContext. See props.createCanvasContext");
        }
        return this.canvasContext;
      }
      /** Create a fence sync object */
      createFence() {
        throw new Error("createFence() not implemented");
      }
      /** Create a RenderPass using the default CommandEncoder */
      beginRenderPass(props) {
        return this.commandEncoder.beginRenderPass(props);
      }
      /** Create a ComputePass using the default CommandEncoder*/
      beginComputePass(props) {
        return this.commandEncoder.beginComputePass(props);
      }
      /**
       * Internal helper for encoding CPU-to-buffer uploads in submission order.
       * Backends may record onto the supplied command encoder or fall back to an
       * immediate write when no separate queue ordering is required.
       */
      writeBufferViaCommandEncoder(_commandEncoder, _destinationBuffer, _data, _byteOffset = 0) {
        throw new Error("writeBufferViaCommandEncoder() not implemented");
      }
      /**
       * Generate mipmaps for a WebGPU texture.
       * WebGPU textures must be created up front with the required mip count, usage flags, and a format that supports the chosen generation path.
       * WebGL uses `Texture.generateMipmapsWebGL()` directly because the backend manages mip generation on the texture object itself.
       */
      generateMipmapsWebGPU(_texture) {
        throw new Error("not implemented");
      }
      /** Internal helper for creating a shareable WebGL render-pipeline implementation. */
      _createSharedRenderPipelineWebGL(_props) {
        throw new Error("_createSharedRenderPipelineWebGL() not implemented");
      }
      /** Internal WebGPU-only helper for retrieving the native bind-group layout for a pipeline group. */
      _createBindGroupLayoutWebGPU(_pipeline, _group) {
        throw new Error("_createBindGroupLayoutWebGPU() not implemented");
      }
      /** Internal WebGPU-only helper for creating a native bind group. */
      _createBindGroupWebGPU(_bindGroupLayout, _shaderLayout, _bindings, _group, _label) {
        throw new Error("_createBindGroupWebGPU() not implemented");
      }
      /**
       * Internal helper that returns `true` when timestamp-query GPU timing should be
       * collected for this device.
       */
      _supportsDebugGPUTime() {
        return this.features.has("timestamp-query") && Boolean(this.props.debug || this.props.debugGPUTime);
      }
      /**
       * Internal helper that enables device-managed GPU timing collection on the
       * default command encoder. Reuses the existing query set if timing is already enabled.
       *
       * @param queryCount - Number of timestamp slots reserved for profiled passes.
       * @returns The device-managed timestamp QuerySet, or `null` when timing is not supported or could not be enabled.
       */
      _enableDebugGPUTime(queryCount = 256) {
        if (!this._supportsDebugGPUTime()) {
          return null;
        }
        if (this._debugGPUTimeQuery) {
          return this._debugGPUTimeQuery;
        }
        try {
          this._debugGPUTimeQuery = this.createQuerySet({ type: "timestamp", count: queryCount });
          this.commandEncoder = this.createCommandEncoder({
            id: this.commandEncoder.props.id,
            timeProfilingQuerySet: this._debugGPUTimeQuery
          });
        } catch {
          this._debugGPUTimeQuery = null;
        }
        return this._debugGPUTimeQuery;
      }
      /**
       * Internal helper that disables device-managed GPU timing collection and restores
       * the default command encoder to an unprofiled state.
       */
      _disableDebugGPUTime() {
        if (!this._debugGPUTimeQuery) {
          return;
        }
        if (this.commandEncoder.getTimeProfilingQuerySet() === this._debugGPUTimeQuery) {
          this.commandEncoder = this.createCommandEncoder({
            id: this.commandEncoder.props.id
          });
        }
        this._debugGPUTimeQuery.destroy();
        this._debugGPUTimeQuery = null;
      }
      /** Internal helper that returns `true` when device-managed GPU timing is currently active. */
      _isDebugGPUTimeEnabled() {
        return this._debugGPUTimeQuery !== null;
      }
      // DEPRECATED METHODS
      /** @deprecated Use getDefaultCanvasContext() */
      getCanvasContext() {
        return this.getDefaultCanvasContext();
      }
      // WebGL specific HACKS - enables app to remove webgl import
      // Use until we have a better way to handle these
      /** @deprecated - will be removed - should use command encoder */
      readPixelsToArrayWebGL(source, options) {
        throw new Error("not implemented");
      }
      /** @deprecated - will be removed - should use command encoder */
      readPixelsToBufferWebGL(source, options) {
        throw new Error("not implemented");
      }
      /** @deprecated - will be removed - should use WebGPU parameters (pipeline) */
      setParametersWebGL(parameters) {
        throw new Error("not implemented");
      }
      /** @deprecated - will be removed - should use WebGPU parameters (pipeline) */
      getParametersWebGL(parameters) {
        throw new Error("not implemented");
      }
      /** @deprecated - will be removed - should use WebGPU parameters (pipeline) */
      withParametersWebGL(parameters, func) {
        throw new Error("not implemented");
      }
      /** @deprecated - will be removed - should use clear arguments in RenderPass */
      clearWebGL(options) {
        throw new Error("not implemented");
      }
      /** @deprecated - will be removed - should use for debugging only */
      resetWebGL() {
        throw new Error("not implemented");
      }
      // INTERNAL LUMA.GL METHODS
      getModuleData(moduleName) {
        this._moduleData[moduleName] ||= {};
        return this._moduleData[moduleName];
      }
      // INTERNAL HELPERS
      // IMPLEMENTATION
      /** Helper to get the canvas context props */
      static _getCanvasContextProps(props) {
        return props.createCanvasContext === true ? {} : props.createCanvasContext;
      }
      _getDeviceTextureFormatCapabilities(format) {
        const genericCapabilities = textureFormatDecoder.getCapabilities(format);
        const checkFeature = (feature) => (typeof feature === "string" ? this.features.has(feature) : feature) ?? true;
        const supported = checkFeature(genericCapabilities.create);
        return {
          format,
          create: supported,
          render: supported && checkFeature(genericCapabilities.render),
          filter: supported && checkFeature(genericCapabilities.filter),
          blend: supported && checkFeature(genericCapabilities.blend),
          store: supported && checkFeature(genericCapabilities.store)
        };
      }
      /** Subclasses use this to support .createBuffer() overloads */
      _normalizeBufferProps(props) {
        if (props instanceof ArrayBuffer || ArrayBuffer.isView(props)) {
          props = { data: props };
        }
        const newProps = { ...props };
        const usage = props.usage || 0;
        if (usage & Buffer2.INDEX) {
          if (!props.indexType) {
            if (props.data instanceof Uint32Array) {
              newProps.indexType = "uint32";
            } else if (props.data instanceof Uint16Array) {
              newProps.indexType = "uint16";
            } else if (props.data instanceof Uint8Array) {
              newProps.data = new Uint16Array(props.data);
              newProps.indexType = "uint16";
            }
          }
          if (!newProps.indexType) {
            throw new Error("indices buffer content must be of type uint16 or uint32");
          }
        }
        return newProps;
      }
    };
  }
});

// ../node_modules/@luma.gl/core/dist/adapter/canvas-observer.js
var CanvasObserver;
var init_canvas_observer = __esm({
  "../node_modules/@luma.gl/core/dist/adapter/canvas-observer.js"() {
    CanvasObserver = class {
      /** Observer options and event callbacks. */
      props;
      _resizeObserver;
      _intersectionObserver;
      _observeDevicePixelRatioTimeout = null;
      _observeDevicePixelRatioMediaQuery = null;
      _handleDevicePixelRatioChange = () => this._refreshDevicePixelRatio();
      _trackPositionInterval = null;
      _started = false;
      /** Whether the DOM observers and polling loops have been started. */
      get started() {
        return this._started;
      }
      /**
       * Creates an observer coordinator for one HTML canvas.
       *
       * @param props - Observer options and event callbacks.
       */
      constructor(props) {
        this.props = props;
      }
      /** Starts DOM observation and optional position polling. */
      start() {
        if (this._started || !this.props.canvas) {
          return;
        }
        this._started = true;
        this._intersectionObserver ||= new IntersectionObserver((entries) => this.props.onIntersection(entries));
        this._resizeObserver ||= new ResizeObserver((entries) => this.props.onResize(entries));
        this._intersectionObserver.observe(this.props.canvas);
        const box = this.props.resizeObserverBox;
        try {
          this._resizeObserver.observe(this.props.canvas, { box });
        } catch {
          this._resizeObserver.observe(this.props.canvas, { box: "content-box" });
        }
        this._observeDevicePixelRatioTimeout = setTimeout(() => this._refreshDevicePixelRatio(), 0);
        if (this.props.trackPosition) {
          this._trackPosition();
        }
      }
      /** Stops DOM observation, media-query listeners, and position polling. */
      stop() {
        if (!this._started) {
          return;
        }
        this._started = false;
        if (this._observeDevicePixelRatioTimeout) {
          clearTimeout(this._observeDevicePixelRatioTimeout);
          this._observeDevicePixelRatioTimeout = null;
        }
        if (this._observeDevicePixelRatioMediaQuery) {
          this._observeDevicePixelRatioMediaQuery.removeEventListener("change", this._handleDevicePixelRatioChange);
          this._observeDevicePixelRatioMediaQuery = null;
        }
        if (this._trackPositionInterval) {
          clearInterval(this._trackPositionInterval);
          this._trackPositionInterval = null;
        }
        this._resizeObserver?.disconnect();
        this._intersectionObserver?.disconnect();
      }
      /** Reports the current device pixel ratio and arms the media query for its next change. */
      _refreshDevicePixelRatio() {
        if (!this._started) {
          return;
        }
        this.props.onDevicePixelRatioChange();
        this._observeDevicePixelRatioMediaQuery?.removeEventListener("change", this._handleDevicePixelRatioChange);
        this._observeDevicePixelRatioMediaQuery = matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
        this._observeDevicePixelRatioMediaQuery.addEventListener("change", this._handleDevicePixelRatioChange, { once: true });
      }
      /**
       * Starts periodic position callbacks while the observer remains active.
       *
       * @param intervalMs - Poll interval in milliseconds.
       */
      _trackPosition(intervalMs = 100) {
        if (this._trackPositionInterval) {
          return;
        }
        this._trackPositionInterval = setInterval(() => {
          if (!this._started) {
            if (this._trackPositionInterval) {
              clearInterval(this._trackPositionInterval);
              this._trackPositionInterval = null;
            }
          } else {
            this.props.onPositionChange();
          }
        }, intervalMs);
      }
    };
  }
});

// ../node_modules/@luma.gl/core/dist/utils/promise-utils.js
function withResolvers() {
  let resolve;
  let reject;
  const promise = new Promise((_resolve, _reject) => {
    resolve = _resolve;
    reject = _reject;
  });
  return { promise, resolve, reject };
}
var init_promise_utils = __esm({
  "../node_modules/@luma.gl/core/dist/utils/promise-utils.js"() {
  }
});

// ../node_modules/@luma.gl/core/dist/utils/assert.js
function assert2(condition, message) {
  if (!condition) {
    const error = new Error(message ?? "luma.gl assertion failed.");
    Error.captureStackTrace?.(error, assert2);
    throw error;
  }
}
function assertDefined(value, message) {
  assert2(value, message);
  return value;
}
var init_assert2 = __esm({
  "../node_modules/@luma.gl/core/dist/utils/assert.js"() {
  }
});

// ../node_modules/@luma.gl/core/dist/adapter/canvas-surface.js
function getContainer(container) {
  if (typeof container === "string") {
    const element = document.getElementById(container);
    if (!element) {
      throw new Error(`${container} is not an HTML element`);
    }
    return element;
  }
  if (container) {
    return container;
  }
  return document.body;
}
function getCanvasFromDOM(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!CanvasSurface.isHTMLCanvas(canvas)) {
    throw new Error("Object is not a canvas element");
  }
  return canvas;
}
function createCanvasElement(props) {
  const { width, height } = props;
  const newCanvas = document.createElement("canvas");
  newCanvas.id = uid("lumagl-auto-created-canvas");
  newCanvas.width = width || 1;
  newCanvas.height = height || 1;
  newCanvas.style.width = Number.isFinite(width) ? `${width}px` : "100%";
  newCanvas.style.height = Number.isFinite(height) ? `${height}px` : "100%";
  if (!props?.visible) {
    newCanvas.style.visibility = "hidden";
  }
  const container = getContainer(props?.container || null);
  container.insertBefore(newCanvas, container.firstChild);
  return newCanvas;
}
function scalePixels(pixel, ratio, width, height, yInvert) {
  const point = pixel;
  const x = scaleX(point[0], ratio, width);
  let y = scaleY(point[1], ratio, height, yInvert);
  let temporary = scaleX(point[0] + 1, ratio, width);
  const xHigh = temporary === width - 1 ? temporary : temporary - 1;
  temporary = scaleY(point[1] + 1, ratio, height, yInvert);
  let yHigh;
  if (yInvert) {
    temporary = temporary === 0 ? temporary : temporary + 1;
    yHigh = y;
    y = temporary;
  } else {
    yHigh = temporary === height - 1 ? temporary : temporary - 1;
  }
  return {
    x,
    y,
    width: Math.max(xHigh - x + 1, 1),
    height: Math.max(yHigh - y + 1, 1)
  };
}
function scaleX(x, ratio, width) {
  return Math.min(Math.round(x * ratio), width - 1);
}
function scaleY(y, ratio, height, yInvert) {
  return yInvert ? Math.max(0, height - 1 - Math.round(y * ratio)) : Math.min(Math.round(y * ratio), height - 1);
}
var CanvasSurface;
var init_canvas_surface = __esm({
  "../node_modules/@luma.gl/core/dist/adapter/canvas-surface.js"() {
    init_dist();
    init_canvas_observer();
    init_uid();
    init_promise_utils();
    init_assert2();
    CanvasSurface = class _CanvasSurface {
      static isHTMLCanvas(canvas) {
        return typeof HTMLCanvasElement !== "undefined" && canvas instanceof HTMLCanvasElement;
      }
      static isOffscreenCanvas(canvas) {
        return typeof OffscreenCanvas !== "undefined" && canvas instanceof OffscreenCanvas;
      }
      static defaultProps = {
        id: void 0,
        canvas: null,
        width: 800,
        height: 600,
        useDevicePixels: true,
        pixelSizeSource: "exact",
        autoResize: true,
        container: null,
        visible: true,
        alphaMode: "opaque",
        colorSpace: "srgb",
        colorFormat: void 0,
        toneMapping: "standard",
        trackPosition: false
      };
      id;
      props;
      canvas;
      /** Handle to HTML canvas */
      htmlCanvas;
      /** Handle to wrapped OffScreenCanvas */
      offscreenCanvas;
      type;
      /** Promise that resolved once the resize observer has updated the pixel size */
      initialized;
      isInitialized = false;
      /** Visibility is automatically updated (via an IntersectionObserver) */
      isVisible = true;
      /** Width of canvas in CSS units (tracked by a ResizeObserver) */
      cssWidth;
      /** Height of canvas in CSS units (tracked by a ResizeObserver) */
      cssHeight;
      /** Device pixel ratio. Automatically updated via media queries */
      devicePixelRatio;
      /** Exact width of canvas in physical pixels (tracked by a ResizeObserver) */
      devicePixelWidth;
      /** Exact height of canvas in physical pixels (tracked by a ResizeObserver) */
      devicePixelHeight;
      /** Width of drawing buffer: automatically tracks this.pixelWidth if props.autoResize is true */
      drawingBufferWidth;
      /** Height of drawing buffer: automatically tracks this.pixelHeight if props.autoResize is true */
      drawingBufferHeight;
      /** Resolves when the canvas is initialized, i.e. when the ResizeObserver has updated the pixel size */
      _initializedResolvers = withResolvers();
      _canvasObserver;
      /** Position of the canvas in the document, updated by a timer */
      _position = [0, 0];
      /** Whether this canvas context has been destroyed */
      destroyed = false;
      /** Whether the drawing buffer size needs to be resized (deferred resizing to avoid flicker) */
      _needsDrawingBufferResize = true;
      /** Drawing buffer size the device was last configured for; subclass constructors configure at the initial canvas size */
      _configuredDrawingBufferSize = [0, 0];
      /** Canvas size when the pending drawing buffer resize was requested */
      _canvasSizeAtResizeRequest = [0, 0];
      toString() {
        return `${this[Symbol.toStringTag]}(${this.id})`;
      }
      constructor(props) {
        this.props = { ..._CanvasSurface.defaultProps, ...props };
        props = this.props;
        this.initialized = this._initializedResolvers.promise;
        if (!isBrowser()) {
          this.canvas = { width: props.width || 1, height: props.height || 1 };
        } else if (!props.canvas) {
          this.canvas = createCanvasElement(props);
        } else if (typeof props.canvas === "string") {
          this.canvas = getCanvasFromDOM(props.canvas);
        } else {
          this.canvas = props.canvas;
        }
        if (_CanvasSurface.isHTMLCanvas(this.canvas)) {
          this.id = props.id || this.canvas.id;
          this.type = "html-canvas";
          this.htmlCanvas = this.canvas;
        } else if (_CanvasSurface.isOffscreenCanvas(this.canvas)) {
          this.id = props.id || "offscreen-canvas";
          this.type = "offscreen-canvas";
          this.offscreenCanvas = this.canvas;
        } else {
          this.id = props.id || "node-canvas-context";
          this.type = "node";
        }
        this.cssWidth = this.htmlCanvas?.clientWidth || this.canvas.width;
        this.cssHeight = this.htmlCanvas?.clientHeight || this.canvas.height;
        this.devicePixelWidth = this.canvas.width;
        this.devicePixelHeight = this.canvas.height;
        this.drawingBufferWidth = this.canvas.width;
        this.drawingBufferHeight = this.canvas.height;
        this._configuredDrawingBufferSize = [this.canvas.width, this.canvas.height];
        this._canvasSizeAtResizeRequest = [this.canvas.width, this.canvas.height];
        this.devicePixelRatio = globalThis.devicePixelRatio || 1;
        this._position = [0, 0];
        this._canvasObserver = new CanvasObserver({
          canvas: this.htmlCanvas,
          trackPosition: this.props.trackPosition,
          resizeObserverBox: this.props.pixelSizeSource === "css-dpr" ? "content-box" : "device-pixel-content-box",
          onResize: (entries) => this._handleResize(entries),
          onIntersection: (entries) => this._handleIntersection(entries),
          onDevicePixelRatioChange: () => this._observeDevicePixelRatio(),
          onPositionChange: () => this.updatePosition()
        });
      }
      destroy() {
        if (!this.destroyed) {
          this.destroyed = true;
          this._stopObservers();
          this.device = null;
        }
      }
      setProps(props) {
        if ("useDevicePixels" in props) {
          this.props.useDevicePixels = props.useDevicePixels || false;
          this._updateDrawingBufferSize();
        }
        return this;
      }
      /** Returns a framebuffer with properly resized current 'swap chain' textures */
      getCurrentFramebuffer(options) {
        this._resizeDrawingBufferIfNeeded();
        return this._getCurrentFramebuffer(options);
      }
      getCSSSize() {
        return [this.cssWidth, this.cssHeight];
      }
      getPosition() {
        return this._position;
      }
      getDevicePixelSize() {
        return [this.devicePixelWidth, this.devicePixelHeight];
      }
      getDrawingBufferSize() {
        return [this.drawingBufferWidth, this.drawingBufferHeight];
      }
      getMaxDrawingBufferSize() {
        const maxTextureDimension = this.device.limits.maxTextureDimension2D;
        return [maxTextureDimension, maxTextureDimension];
      }
      /**
       * Request a deferred resize. If canvas dimensions differ from their values at the latest
       * pending request when it is applied, the current canvas dimensions take precedence.
       */
      setDrawingBufferSize(width, height) {
        width = Math.floor(width);
        height = Math.floor(height);
        if (this.drawingBufferWidth === width && this.drawingBufferHeight === height) {
          if (this._needsDrawingBufferResize) {
            this._canvasSizeAtResizeRequest = [this.canvas.width, this.canvas.height];
          }
          return;
        }
        this.drawingBufferWidth = width;
        this.drawingBufferHeight = height;
        this._canvasSizeAtResizeRequest = [this.canvas.width, this.canvas.height];
        this._needsDrawingBufferResize = true;
      }
      getDevicePixelRatio() {
        const devicePixelRatio2 = typeof window !== "undefined" && window.devicePixelRatio;
        return devicePixelRatio2 || 1;
      }
      cssToDevicePixels(cssPixel, yInvert = true) {
        const ratio = this.cssToDeviceRatio();
        const [width, height] = this.getDrawingBufferSize();
        return scalePixels(cssPixel, ratio, width, height, yInvert);
      }
      /** @deprecated - use .getDevicePixelSize() */
      getPixelSize() {
        return this.getDevicePixelSize();
      }
      /** @deprecated Use the current drawing buffer size for projection setup. */
      getAspect() {
        const [width, height] = this.getDrawingBufferSize();
        return width > 0 && height > 0 ? width / height : 1;
      }
      /** @deprecated Returns multiplier need to convert CSS size to Device size */
      cssToDeviceRatio() {
        try {
          const [drawingBufferWidth] = this.getDrawingBufferSize();
          const [cssWidth] = this.getCSSSize();
          return cssWidth ? drawingBufferWidth / cssWidth : 1;
        } catch {
          return 1;
        }
      }
      /** @deprecated Use canvasContext.setDrawingBufferSize() */
      resize(size) {
        this.setDrawingBufferSize(size.width, size.height);
      }
      _setAutoCreatedCanvasId(id) {
        if (this.htmlCanvas?.id === "lumagl-auto-created-canvas") {
          this.htmlCanvas.id = id;
        }
      }
      /**
       * Starts DOM observation after the derived context and its device are fully initialized.
       *
       * `CanvasSurface` construction runs before subclasses can assign `this.device`, and the
       * default WebGL canvas context is created before `WebGLDevice` has initialized `limits`,
       * `features`, and the rest of its runtime state. Deferring observer startup avoids early
       * `ResizeObserver` and DPR callbacks running against a partially initialized device.
       */
      _startObservers() {
        if (this.destroyed) {
          return;
        }
        this._canvasObserver.start();
      }
      /**
       * Stops all DOM observation and timers associated with a canvas surface.
       *
       * This pairs with `_startObservers()` so teardown uses the same lifecycle whether a context is
       * explicitly destroyed, abandoned during device reuse, or temporarily has not started observing
       * yet. Centralizing shutdown here keeps resize/DPR/position watchers from surviving past the
       * lifetime of the owning device.
       */
      _stopObservers() {
        this._canvasObserver.stop();
      }
      _handleIntersection(entries) {
        if (this.destroyed) {
          return;
        }
        const entry = entries.find((entry_) => entry_.target === this.canvas);
        if (!entry) {
          return;
        }
        const isVisible = entry.isIntersecting;
        if (this.isVisible !== isVisible) {
          this.isVisible = isVisible;
          this.device.props.onVisibilityChange(this);
        }
      }
      _handleResize(entries) {
        if (this.destroyed) {
          return;
        }
        const entry = entries.find((entry_) => entry_.target === this.canvas);
        if (!entry) {
          return;
        }
        const contentBoxSize = assertDefined(entry.contentBoxSize?.[0]);
        this.cssWidth = contentBoxSize.inlineSize;
        this.cssHeight = contentBoxSize.blockSize;
        const oldPixelSize = this.getDevicePixelSize();
        this._setDevicePixelSize(this._getDevicePixelSizeFromResizeEntry(entry));
        this._updateDrawingBufferSize();
        this.device.props.onResize(this, { oldPixelSize });
      }
      _updateDrawingBufferSize() {
        if (this.props.autoResize) {
          if (typeof this.props.useDevicePixels === "number") {
            const devicePixelRatio2 = this.props.useDevicePixels;
            this.setDrawingBufferSize(this.cssWidth * devicePixelRatio2, this.cssHeight * devicePixelRatio2);
          } else if (this.props.useDevicePixels) {
            this.setDrawingBufferSize(this.devicePixelWidth, this.devicePixelHeight);
          } else {
            this.setDrawingBufferSize(this.cssWidth, this.cssHeight);
          }
        }
        this._initializedResolvers.resolve();
        this.isInitialized = true;
        this.updatePosition();
      }
      _getDevicePixelSizeFromResizeEntry(entry) {
        const contentBoxSize = assertDefined(entry.contentBoxSize?.[0]);
        if (this.props.pixelSizeSource === "css-dpr") {
          return this._getDevicePixelSizeFromCSSSize(contentBoxSize.inlineSize, contentBoxSize.blockSize);
        }
        return {
          devicePixelWidth: entry.devicePixelContentBoxSize?.[0]?.inlineSize || contentBoxSize.inlineSize * devicePixelRatio,
          devicePixelHeight: entry.devicePixelContentBoxSize?.[0]?.blockSize || contentBoxSize.blockSize * devicePixelRatio
        };
      }
      _getDevicePixelSizeFromCSSSize(cssWidth, cssHeight) {
        const devicePixelRatio2 = this.getDevicePixelRatio();
        return {
          devicePixelWidth: Math.floor(cssWidth * devicePixelRatio2),
          devicePixelHeight: Math.floor(cssHeight * devicePixelRatio2)
        };
      }
      _setDevicePixelSize({ devicePixelWidth, devicePixelHeight }) {
        const [maxDevicePixelWidth, maxDevicePixelHeight] = this.getMaxDrawingBufferSize();
        this.devicePixelWidth = Math.max(1, Math.min(devicePixelWidth, maxDevicePixelWidth));
        this.devicePixelHeight = Math.max(1, Math.min(devicePixelHeight, maxDevicePixelHeight));
      }
      _resizeDrawingBufferIfNeeded() {
        if (this._needsDrawingBufferResize) {
          this._needsDrawingBufferResize = false;
          const [canvasWidthAtResizeRequest, canvasHeightAtResizeRequest] = this._canvasSizeAtResizeRequest;
          if (this.canvas.width !== canvasWidthAtResizeRequest || this.canvas.height !== canvasHeightAtResizeRequest) {
            this.drawingBufferWidth = this.canvas.width;
            this.drawingBufferHeight = this.canvas.height;
          }
          const canvasSizeChanged = this.drawingBufferWidth !== this.canvas.width || this.drawingBufferHeight !== this.canvas.height;
          if (canvasSizeChanged) {
            this.canvas.width = this.drawingBufferWidth;
            this.canvas.height = this.drawingBufferHeight;
          }
          const [configuredWidth, configuredHeight] = this._configuredDrawingBufferSize;
          const configuredSizeChanged = this.drawingBufferWidth !== configuredWidth || this.drawingBufferHeight !== configuredHeight;
          if (configuredSizeChanged) {
            this._configureDevice();
            this._configuredDrawingBufferSize = [this.drawingBufferWidth, this.drawingBufferHeight];
          }
        }
      }
      _observeDevicePixelRatio() {
        if (this.destroyed || !this._canvasObserver.started) {
          return;
        }
        const oldRatio = this.devicePixelRatio;
        this.devicePixelRatio = window.devicePixelRatio;
        if (this.props.pixelSizeSource === "css-dpr") {
          const oldPixelSize = this.getDevicePixelSize();
          this._setDevicePixelSize(this._getDevicePixelSizeFromCSSSize(this.cssWidth, this.cssHeight));
          this._updateDrawingBufferSize();
          this.device.props.onResize(this, { oldPixelSize });
        }
        this.updatePosition();
        this.device.props.onDevicePixelRatioChange?.(this, {
          oldRatio
        });
      }
      updatePosition() {
        if (this.destroyed) {
          return;
        }
        const newRect = this.htmlCanvas?.getBoundingClientRect();
        if (newRect) {
          const position = [newRect.left, newRect.top];
          this._position ??= position;
          const positionChanged = position[0] !== this._position[0] || position[1] !== this._position[1];
          if (positionChanged) {
            const oldPosition = this._position;
            this._position = position;
            this.device.props.onPositionChange?.(this, {
              oldPosition
            });
          }
        }
      }
    };
  }
});

// ../node_modules/@luma.gl/core/dist/adapter/canvas-context.js
var CanvasContext;
var init_canvas_context = __esm({
  "../node_modules/@luma.gl/core/dist/adapter/canvas-context.js"() {
    init_canvas_surface();
    CanvasContext = class extends CanvasSurface {
      static defaultProps = CanvasSurface.defaultProps;
    };
  }
});

// ../node_modules/@luma.gl/core/dist/adapter/presentation-context.js
var PresentationContext;
var init_presentation_context = __esm({
  "../node_modules/@luma.gl/core/dist/adapter/presentation-context.js"() {
    init_canvas_surface();
    PresentationContext = class extends CanvasSurface {
    };
  }
});

// ../node_modules/@luma.gl/core/dist/adapter/resources/sampler.js
var Sampler;
var init_sampler = __esm({
  "../node_modules/@luma.gl/core/dist/adapter/resources/sampler.js"() {
    init_resource();
    Sampler = class _Sampler extends Resource {
      static defaultProps = {
        ...Resource.defaultProps,
        type: "color-sampler",
        addressModeU: "clamp-to-edge",
        addressModeV: "clamp-to-edge",
        addressModeW: "clamp-to-edge",
        magFilter: "nearest",
        minFilter: "nearest",
        mipmapFilter: "none",
        lodMinClamp: 0,
        lodMaxClamp: 32,
        // Per WebGPU spec
        compare: "less-equal",
        maxAnisotropy: 1
      };
      get [Symbol.toStringTag]() {
        return "Sampler";
      }
      constructor(device, props) {
        props = _Sampler.normalizeProps(device, props);
        super(device, props, _Sampler.defaultProps);
      }
      static normalizeProps(device, props) {
        return props;
      }
    };
  }
});

// ../node_modules/@luma.gl/core/dist/adapter/resources/texture.js
var BASE_DIMENSIONS, Texture;
var init_texture = __esm({
  "../node_modules/@luma.gl/core/dist/adapter/resources/texture.js"() {
    init_resource();
    init_sampler();
    init_log();
    init_texture_format_decoder();
    BASE_DIMENSIONS = {
      "1d": "1d",
      "2d": "2d",
      "2d-array": "2d",
      cube: "2d",
      "cube-array": "2d",
      "3d": "3d"
    };
    Texture = class _Texture extends Resource {
      /** The texture can be bound for use as a sampled texture in a shader */
      static SAMPLE = 4;
      /** The texture can be bound for use as a storage texture in a shader */
      static STORAGE = 8;
      /** The texture can be used as a color or depth/stencil attachment in a render pass */
      static RENDER = 16;
      /** The texture can be used as the source of a copy operation */
      static COPY_SRC = 1;
      /** he texture can be used as the destination of a copy or write operation */
      static COPY_DST = 2;
      /** @deprecated Use Texture.SAMPLE */
      static TEXTURE = 4;
      /** @deprecated Use Texture.RENDER */
      static RENDER_ATTACHMENT = 16;
      /** dimension of this texture */
      dimension;
      /** base dimension of this texture */
      baseDimension;
      /** format of this texture */
      format;
      /** width in pixels of this texture */
      width;
      /** height in pixels of this texture */
      height;
      /** depth of this texture */
      depth;
      /** mip levels in this texture */
      mipLevels;
      /** sample count */
      samples;
      /** Rows are multiples of this length, padded with extra bytes if needed */
      byteAlignment;
      /** The ready promise is always resolved. It is provided for type compatibility with DynamicTexture. */
      ready = Promise.resolve(this);
      /** isReady is always true. It is provided for type compatibility with DynamicTexture. */
      isReady = true;
      /** "Time" of last update. Monotonically increasing timestamp. TODO move to DynamicTexture? */
      updateTimestamp;
      get [Symbol.toStringTag]() {
        return "Texture";
      }
      toString() {
        return `Texture(${this.id},${this.format},${this.width}x${this.height})`;
      }
      /** Do not use directly. Create with device.createTexture() */
      constructor(device, props, backendProps) {
        props = _Texture.normalizeProps(device, props);
        super(device, props, _Texture.defaultProps);
        this.dimension = this.props.dimension;
        this.baseDimension = BASE_DIMENSIONS[this.dimension];
        this.format = this.props.format;
        this.width = this.props.width;
        this.height = this.props.height;
        this.depth = this.props.depth;
        this.mipLevels = this.props.mipLevels;
        this.samples = this.props.samples || 1;
        if (this.dimension === "cube") {
          this.depth = 6;
        }
        if (this.props.width === void 0 || this.props.height === void 0) {
          if (device.isExternalImage(props.data)) {
            const size = device.getExternalImageSize(props.data);
            this.width = size?.width || 1;
            this.height = size?.height || 1;
          } else {
            this.width = 1;
            this.height = 1;
            if (this.props.width === void 0 || this.props.height === void 0) {
              log.warn(`${this} created with undefined width or height. This is deprecated. Use DynamicTexture instead.`)();
            }
          }
        }
        this.byteAlignment = backendProps?.byteAlignment || 1;
        this.updateTimestamp = device.incrementTimestamp();
      }
      /**
       * Create a new texture with the same parameters and optionally a different size
       * @note Textures are immutable and cannot be resized after creation, but we can create a similar texture with the same parameters but a new size.
       * @note Does not copy contents of the texture
       */
      clone(size) {
        return this.device.createTexture({ ...this.props, ...size });
      }
      /** Set sampler props associated with this texture */
      setSampler(sampler) {
        this.sampler = sampler instanceof Sampler ? sampler : this.device.createSampler(sampler);
      }
      /**
       * Copy raw image data (bytes) into the texture.
       *
       * @note Deprecated compatibility wrapper over {@link writeData}.
       * @note Uses the same layout defaults and alignment rules as {@link writeData}.
       * @note Tightly packed CPU uploads can omit `bytesPerRow` and `rowsPerImage`.
       * @note If the CPU source rows are padded, pass explicit `bytesPerRow` and `rowsPerImage`.
       * @deprecated Use writeData()
       */
      copyImageData(options) {
        const { data, depth, ...writeOptions } = options;
        this.writeData(data, {
          ...writeOptions,
          depthOrArrayLayers: writeOptions.depthOrArrayLayers ?? depth
        });
      }
      /**
       * Calculates the memory layout of the texture, required when reading and writing data.
       * @return the backend-aligned linear layout, in particular bytesPerRow which includes any required padding for buffer copy/read paths
       */
      computeMemoryLayout(options_ = {}) {
        const options = this._normalizeTextureReadOptions(options_);
        const { width = this.width, height = this.height, depthOrArrayLayers = this.depth } = options;
        const { format, byteAlignment } = this;
        return textureFormatDecoder.computeMemoryLayout({
          format,
          width,
          height,
          depth: depthOrArrayLayers,
          byteAlignment
        });
      }
      /**
       * Read the contents of a texture into a GPU Buffer.
       * @returns A Buffer containing the texture data.
       *
       * @note The memory layout of the texture data is determined by the texture format and dimensions.
       * @note The application can call Texture.computeMemoryLayout() to compute the backend-aligned layout.
       * @note The application can call Buffer.readAsync() to read the returned buffer on the CPU.
       * @note The destination buffer must be supplied by the caller and must be large enough for the requested region.
       * @note On WebGPU this corresponds to a texture-to-buffer copy and uses buffer-copy alignment rules.
       * @note On WebGL, luma.gl emulates the same logical readback behavior.
       */
      readBuffer(options, buffer) {
        throw new Error("readBuffer not implemented");
      }
      /**
       * Reads data from a texture into an ArrayBuffer.
       * @returns An ArrayBuffer containing the texture data.
       *
       * @note The memory layout of the texture data is determined by the texture format and dimensions.
       * @note The application can call Texture.computeMemoryLayout() to compute the layout.
       * @deprecated Use Texture.readBuffer() with an explicit destination buffer, or DynamicTexture.readAsync() for convenience readback.
       */
      readDataAsync(options) {
        throw new Error("readBuffer not implemented");
      }
      /**
       * Writes a GPU Buffer into a texture.
       *
       * @param buffer - Source GPU buffer.
       * @param options - Destination subresource, extent, and source layout options.
       * @note The memory layout of the texture data is determined by the texture format and dimensions.
       * @note The application can call Texture.computeMemoryLayout() to compute the backend-aligned layout.
       * @note On WebGPU this corresponds to a buffer-to-texture copy and uses buffer-copy alignment rules.
       * @note On WebGL, luma.gl emulates the same destination and layout semantics.
       */
      writeBuffer(buffer, options) {
        throw new Error("readBuffer not implemented");
      }
      /**
       * Writes an array buffer into a texture.
       *
       * @param data - Source texel data.
       * @param options - Destination subresource, extent, and source layout options.
       * @note If `bytesPerRow` and `rowsPerImage` are omitted, luma.gl computes a tightly packed CPU-memory layout for the requested region.
       * @note On WebGPU this corresponds to `GPUQueue.writeTexture()` and does not implicitly pad rows to 256 bytes.
       * @note On WebGL, padded CPU data is supported via the same `bytesPerRow` and `rowsPerImage` options.
       */
      writeData(data, options) {
        throw new Error("readBuffer not implemented");
      }
      // IMPLEMENTATION SPECIFIC
      /**
       * WebGL can read data synchronously.
       * @note While it is convenient, the performance penalty is very significant
       */
      readDataSyncWebGL(options) {
        throw new Error("readDataSyncWebGL not available");
      }
      /** Generate mipmaps (WebGL only) */
      generateMipmapsWebGL() {
        throw new Error("generateMipmapsWebGL not available");
      }
      // HELPERS
      /** Ensure we have integer coordinates */
      static normalizeProps(device, props) {
        const newProps = { ...props };
        const { width, height } = newProps;
        if (typeof width === "number") {
          newProps.width = Math.max(1, Math.ceil(width));
        }
        if (typeof height === "number") {
          newProps.height = Math.max(1, Math.ceil(height));
        }
        return newProps;
      }
      /** Initialize texture with supplied props */
      // eslint-disable-next-line max-statements
      _initializeData(data) {
        if (this.device.isExternalImage(data)) {
          this.copyExternalImage({
            image: data,
            width: this.width,
            height: this.height,
            depth: this.depth,
            mipLevel: 0,
            x: 0,
            y: 0,
            z: 0,
            aspect: "all",
            colorSpace: "srgb",
            premultipliedAlpha: false,
            flipY: false
          });
        } else if (data) {
          this.copyImageData({
            data,
            // width: this.width,
            // height: this.height,
            // depth: this.depth,
            mipLevel: 0,
            x: 0,
            y: 0,
            z: 0,
            aspect: "all"
          });
        }
      }
      _normalizeCopyImageDataOptions(options_) {
        const { data, depth, ...writeOptions } = options_;
        const options = this._normalizeTextureWriteOptions({
          ...writeOptions,
          depthOrArrayLayers: writeOptions.depthOrArrayLayers ?? depth
        });
        return { data, depth: options.depthOrArrayLayers, ...options };
      }
      _normalizeCopyExternalImageOptions(options_) {
        const optionsWithoutUndefined = _Texture._omitUndefined(options_);
        const mipLevel = optionsWithoutUndefined.mipLevel ?? 0;
        const mipLevelSize = this._getMipLevelSize(mipLevel);
        const size = this.device.getExternalImageSize(options_.image);
        const options = {
          ..._Texture.defaultCopyExternalImageOptions,
          ...mipLevelSize,
          ...size,
          ...optionsWithoutUndefined
        };
        options.width = Math.min(options.width, mipLevelSize.width - options.x);
        options.height = Math.min(options.height, mipLevelSize.height - options.y);
        options.depth = Math.min(options.depth, mipLevelSize.depthOrArrayLayers - options.z);
        return options;
      }
      _normalizeCopyElementImageOptions(options_) {
        const optionsWithoutUndefined = _Texture._omitUndefined(options_);
        const mipLevel = optionsWithoutUndefined.mipLevel ?? 0;
        const mipLevelSize = this._getMipLevelSize(mipLevel);
        const options = {
          ..._Texture.defaultCopyElementImageOptions,
          ...mipLevelSize,
          ...optionsWithoutUndefined
        };
        options.width = Math.min(options.width, mipLevelSize.width - options.x);
        options.height = Math.min(options.height, mipLevelSize.height - options.y);
        options.depth = Math.min(options.depth, mipLevelSize.depthOrArrayLayers - options.z);
        return options;
      }
      _normalizeTextureReadOptions(options_) {
        const optionsWithoutUndefined = _Texture._omitUndefined(options_);
        const mipLevel = optionsWithoutUndefined.mipLevel ?? 0;
        const mipLevelSize = this._getMipLevelSize(mipLevel);
        const options = {
          ..._Texture.defaultTextureReadOptions,
          ...mipLevelSize,
          ...optionsWithoutUndefined
        };
        options.width = Math.min(options.width, mipLevelSize.width - options.x);
        options.height = Math.min(options.height, mipLevelSize.height - options.y);
        options.depthOrArrayLayers = Math.min(options.depthOrArrayLayers, mipLevelSize.depthOrArrayLayers - options.z);
        return options;
      }
      /**
       * Normalizes a texture read request and validates the color-only readback contract used by the
       * current texture read APIs. Supported dimensions are `2d`, `cube`, `cube-array`,
       * `2d-array`, and `3d`.
       *
       * @throws if the texture format, aspect, or dimension is not supported by the first-pass
       * color-read implementation.
       */
      _getSupportedColorReadOptions(options_) {
        const options = this._normalizeTextureReadOptions(options_);
        const formatInfo = textureFormatDecoder.getInfo(this.format);
        this._validateColorReadAspect(options);
        this._validateColorReadFormat(formatInfo);
        switch (this.dimension) {
          case "2d":
          case "cube":
          case "cube-array":
          case "2d-array":
          case "3d":
            return options;
          default:
            throw new Error(`${this} color readback does not support ${this.dimension} textures`);
        }
      }
      /** Validates that a read request targets the full color aspect of the texture. */
      _validateColorReadAspect(options) {
        if (options.aspect !== "all") {
          throw new Error(`${this} color readback only supports aspect 'all'`);
        }
      }
      /** Validates that a read request targets an uncompressed color-renderable texture format. */
      _validateColorReadFormat(formatInfo) {
        if (formatInfo.compressed) {
          throw new Error(`${this} color readback does not support compressed formats (${this.format})`);
        }
        switch (formatInfo.attachment) {
          case "color":
            return;
          case "depth":
            throw new Error(`${this} color readback does not support depth formats (${this.format})`);
          case "stencil":
            throw new Error(`${this} color readback does not support stencil formats (${this.format})`);
          case "depth-stencil":
            throw new Error(`${this} color readback does not support depth-stencil formats (${this.format})`);
          default:
            throw new Error(`${this} color readback does not support format ${this.format}`);
        }
      }
      _normalizeTextureWriteOptions(options_) {
        const optionsWithoutUndefined = _Texture._omitUndefined(options_);
        const mipLevel = optionsWithoutUndefined.mipLevel ?? 0;
        const mipLevelSize = this._getMipLevelSize(mipLevel);
        const options = {
          ..._Texture.defaultTextureWriteOptions,
          ...mipLevelSize,
          ...optionsWithoutUndefined
        };
        options.width = Math.min(options.width, mipLevelSize.width - options.x);
        options.height = Math.min(options.height, mipLevelSize.height - options.y);
        options.depthOrArrayLayers = Math.min(options.depthOrArrayLayers, mipLevelSize.depthOrArrayLayers - options.z);
        const layout = textureFormatDecoder.computeMemoryLayout({
          format: this.format,
          width: options.width,
          height: options.height,
          depth: options.depthOrArrayLayers,
          byteAlignment: this.byteAlignment
        });
        const minimumBytesPerRow = layout.bytesPerPixel * options.width;
        options.bytesPerRow = optionsWithoutUndefined.bytesPerRow ?? layout.bytesPerRow;
        options.rowsPerImage = optionsWithoutUndefined.rowsPerImage ?? options.height;
        if (options.bytesPerRow < minimumBytesPerRow) {
          throw new Error(`bytesPerRow (${options.bytesPerRow}) must be at least ${minimumBytesPerRow} for ${this.format}`);
        }
        if (options.rowsPerImage < options.height) {
          throw new Error(`rowsPerImage (${options.rowsPerImage}) must be at least ${options.height} for ${this.format}`);
        }
        const bytesPerPixel = this.device.getTextureFormatInfo(this.format).bytesPerPixel;
        if (bytesPerPixel && options.bytesPerRow % bytesPerPixel !== 0) {
          throw new Error(`bytesPerRow (${options.bytesPerRow}) must be a multiple of bytesPerPixel (${bytesPerPixel}) for ${this.format}`);
        }
        return options;
      }
      _getMipLevelSize(mipLevel) {
        const width = Math.max(1, this.width >> mipLevel);
        const height = this.baseDimension === "1d" ? 1 : Math.max(1, this.height >> mipLevel);
        const depthOrArrayLayers = this.dimension === "3d" ? Math.max(1, this.depth >> mipLevel) : this.depth;
        return { width, height, depthOrArrayLayers };
      }
      getAllocatedByteLength() {
        let allocatedByteLength = 0;
        for (let mipLevel = 0; mipLevel < this.mipLevels; mipLevel++) {
          const { width, height, depthOrArrayLayers } = this._getMipLevelSize(mipLevel);
          allocatedByteLength += textureFormatDecoder.computeMemoryLayout({
            format: this.format,
            width,
            height,
            depth: depthOrArrayLayers,
            byteAlignment: 1
          }).byteLength;
        }
        return allocatedByteLength * this.samples;
      }
      static _omitUndefined(options) {
        return Object.fromEntries(Object.entries(options).filter(([, value]) => value !== void 0));
      }
      static defaultProps = {
        ...Resource.defaultProps,
        data: null,
        dimension: "2d",
        format: "rgba8unorm",
        usage: _Texture.SAMPLE | _Texture.RENDER | _Texture.COPY_DST,
        width: void 0,
        height: void 0,
        depth: 1,
        mipLevels: 1,
        samples: void 0,
        sampler: {},
        view: void 0
      };
      static defaultCopyDataOptions = {
        data: void 0,
        byteOffset: 0,
        bytesPerRow: void 0,
        rowsPerImage: void 0,
        width: void 0,
        height: void 0,
        depthOrArrayLayers: void 0,
        depth: 1,
        mipLevel: 0,
        x: 0,
        y: 0,
        z: 0,
        aspect: "all"
      };
      /** Default options */
      static defaultCopyExternalImageOptions = {
        image: void 0,
        sourceX: 0,
        sourceY: 0,
        width: void 0,
        height: void 0,
        depth: 1,
        mipLevel: 0,
        x: 0,
        y: 0,
        z: 0,
        aspect: "all",
        colorSpace: "srgb",
        premultipliedAlpha: false,
        flipY: false
      };
      /** Default options */
      static defaultCopyElementImageOptions = {
        element: void 0,
        width: void 0,
        height: void 0,
        sourceX: 0,
        sourceY: 0,
        sourceWidth: void 0,
        sourceHeight: void 0,
        depth: 1,
        mipLevel: 0,
        x: 0,
        y: 0,
        z: 0,
        aspect: "all",
        colorSpace: "srgb",
        premultipliedAlpha: false,
        flipY: false
      };
      static defaultTextureReadOptions = {
        x: 0,
        y: 0,
        z: 0,
        width: void 0,
        height: void 0,
        depthOrArrayLayers: 1,
        mipLevel: 0,
        aspect: "all"
      };
      static defaultTextureWriteOptions = {
        byteOffset: 0,
        bytesPerRow: void 0,
        rowsPerImage: void 0,
        x: 0,
        y: 0,
        z: 0,
        width: void 0,
        height: void 0,
        depthOrArrayLayers: 1,
        mipLevel: 0,
        aspect: "all"
      };
    };
  }
});

// ../node_modules/@luma.gl/core/dist/adapter/resources/texture-view.js
var TextureView;
var init_texture_view = __esm({
  "../node_modules/@luma.gl/core/dist/adapter/resources/texture-view.js"() {
    init_resource();
    TextureView = class _TextureView extends Resource {
      get [Symbol.toStringTag]() {
        return "TextureView";
      }
      /** Should not be constructed directly. Use `texture.createView(props)` */
      constructor(device, props) {
        super(device, props, _TextureView.defaultProps);
      }
      static defaultProps = {
        ...Resource.defaultProps,
        format: void 0,
        dimension: void 0,
        aspect: "all",
        baseMipLevel: 0,
        mipLevelCount: void 0,
        baseArrayLayer: 0,
        arrayLayerCount: void 0
      };
    };
  }
});

// ../node_modules/@luma.gl/core/dist/adapter/resources/external-texture.js
var ExternalTexture;
var init_external_texture = __esm({
  "../node_modules/@luma.gl/core/dist/adapter/resources/external-texture.js"() {
    init_resource();
    ExternalTexture = class _ExternalTexture extends Resource {
      /** Width in pixels for this concrete sampled binding. */
      width;
      /** Height in pixels for this concrete sampled binding. */
      height;
      /** Device timestamp of this external binding acquisition. */
      updateTimestamp;
      /** Resource label used by debug output. */
      get [Symbol.toStringTag]() {
        return "ExternalTexture";
      }
      /**
       * Creates concrete external binding metadata from a source or borrowed handle.
       * @param device Device that owns this concrete external binding snapshot.
       * @param props Source, borrowed handle, dimensions, and sampler for this snapshot.
       */
      constructor(device, props) {
        super(device, props, _ExternalTexture.defaultProps);
        const sourceSize = this.props.source ? device.getExternalImageSize(this.props.source) : null;
        this.width = this.props.width || sourceSize?.width || 0;
        this.height = this.props.height || sourceSize?.height || 0;
        this.updateTimestamp = device.incrementTimestamp();
      }
      /** Default resolved properties used by concrete external texture bindings. */
      static defaultProps = {
        ...Resource.defaultProps,
        source: void 0,
        width: 0,
        height: 0,
        colorSpace: "srgb",
        sampler: {}
      };
    };
  }
});

// ../node_modules/@luma.gl/core/dist/adapter-utils/format-compiler-log.js
function formatCompilerLog(shaderLog, source, options) {
  let formattedLog = "";
  const lines = source.split(/\r?\n/);
  const log2 = shaderLog.slice().sort((a, b) => a.lineNum - b.lineNum);
  switch (options?.showSourceCode || "no") {
    case "all":
      let currentMessageIndex = 0;
      for (let lineNum = 1; lineNum <= lines.length; lineNum++) {
        const line = lines[lineNum - 1];
        const currentMessage = log2[currentMessageIndex];
        if (line && currentMessage) {
          formattedLog += getNumberedLine(line, lineNum, options);
        }
        while (log2.length > currentMessageIndex && currentMessage.lineNum === lineNum) {
          const message = log2[currentMessageIndex++];
          if (message) {
            formattedLog += formatCompilerMessage(message, lines, message.lineNum, {
              ...options,
              inlineSource: false
            });
          }
        }
      }
      while (log2.length > currentMessageIndex) {
        const message = log2[currentMessageIndex++];
        if (message) {
          formattedLog += formatCompilerMessage(message, [], 0, {
            ...options,
            inlineSource: false
          });
        }
      }
      return formattedLog;
    case "issues":
    case "no":
      for (const message of shaderLog) {
        formattedLog += formatCompilerMessage(message, lines, message.lineNum, {
          inlineSource: options?.showSourceCode !== "no"
        });
      }
      return formattedLog;
  }
}
function formatCompilerMessage(message, lines, lineNum, options) {
  if (options?.inlineSource) {
    const numberedLines = getNumberedLines(lines, lineNum);
    const positionIndicator = message.linePos > 0 ? `${" ".repeat(message.linePos + 5)}^^^
` : "";
    return `
${numberedLines}${positionIndicator}${message.type.toUpperCase()}: ${message.message}

`;
  }
  const color = message.type === "error" ? "red" : "orange";
  return options?.html ? `<div class='luma-compiler-log-${message.type}' style="color:${color};"><b> ${message.type.toUpperCase()}: ${message.message}</b></div>` : `${message.type.toUpperCase()}: ${message.message}`;
}
function getNumberedLines(lines, lineNum, options) {
  let numberedLines = "";
  for (let lineIndex = lineNum - 2; lineIndex <= lineNum; lineIndex++) {
    const sourceLine = lines[lineIndex - 1];
    if (sourceLine !== void 0) {
      numberedLines += getNumberedLine(sourceLine, lineNum, options);
    }
  }
  return numberedLines;
}
function getNumberedLine(line, lineNum, options) {
  const escapedLine = options?.html ? escapeHTML(line) : line;
  return `${padLeft(String(lineNum), 4)}: ${escapedLine}${options?.html ? "<br/>" : "\n"}`;
}
function padLeft(string, paddedLength) {
  let result = "";
  for (let i = string.length; i < paddedLength; ++i) {
    result += " ";
  }
  return result + string;
}
function escapeHTML(unsafe) {
  return unsafe.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;");
}
var init_format_compiler_log = __esm({
  "../node_modules/@luma.gl/core/dist/adapter-utils/format-compiler-log.js"() {
  }
});

// ../node_modules/@luma.gl/core/dist/adapter/resources/shader.js
function getShaderIdFromProps(props) {
  return getShaderName(props.source) || props.id || uid(`unnamed ${props.stage}-shader`);
}
function getShaderName(shader, defaultName = "unnamed") {
  const SHADER_NAME_REGEXP = /#define[\s*]SHADER_NAME[\s*]([A-Za-z0-9_-]+)[\s*]/;
  const match = SHADER_NAME_REGEXP.exec(shader);
  return match?.[1] ?? defaultName;
}
var Shader;
var init_shader = __esm({
  "../node_modules/@luma.gl/core/dist/adapter/resources/shader.js"() {
    init_resource();
    init_log();
    init_uid();
    init_format_compiler_log();
    Shader = class _Shader extends Resource {
      get [Symbol.toStringTag]() {
        return "Shader";
      }
      /** The stage of this shader */
      stage;
      /** The source code of this shader */
      source;
      /** The compilation status of the shader. 'pending' if compilation is asynchronous, and on production */
      compilationStatus = "pending";
      /** Create a new Shader instance */
      constructor(device, props) {
        props = { ...props, debugShaders: props.debugShaders || device.props.debugShaders || "errors" };
        super(device, { id: getShaderIdFromProps(props), ...props }, _Shader.defaultProps);
        this.stage = this.props.stage;
        this.source = this.props.source;
      }
      /** Get compiler log synchronously (WebGL only) */
      getCompilationInfoSync() {
        return null;
      }
      /** Get translated shader source in host platform's native language (HLSL, GLSL, and even GLSL ES), if available */
      getTranslatedSource() {
        return null;
      }
      // PORTABLE HELPERS
      /** In browser logging of errors */
      async debugShader() {
        const trigger = this.props.debugShaders;
        switch (trigger) {
          case "never":
            return;
          case "errors":
            if (this.compilationStatus === "success") {
              return;
            }
            break;
          case "warnings":
          case "always":
            break;
        }
        try {
          const messages = await this.getCompilationInfo();
          if (trigger === "warnings" && messages?.length === 0) {
            return;
          }
          this._displayShaderLog(messages, this.id);
        } catch (error) {
          log.warn(`Shader ${this.id}: failed to fetch compilation info during debug logging`, error)();
        }
      }
      // PRIVATE
      /**
       * In-browser UI logging of errors
       * TODO - this HTML formatting code should not be in Device, should be pluggable
       */
      _displayShaderLog(messages, shaderId) {
        if (typeof document === "undefined" || !document?.createElement) {
          return;
        }
        const shaderName = shaderId;
        const shaderTitle = `${this.stage} shader "${shaderName}"`;
        const htmlLog = formatCompilerLog(messages, this.source, { showSourceCode: "all", html: true });
        const translatedSource = this.getTranslatedSource();
        const container = document.createElement("div");
        container.innerHTML = `<h1>Compilation error in ${shaderTitle}</h1>
<div style="display:flex;position:fixed;top:10px;right:20px;gap:2px;">
<button id="copy">Copy source</button><br/>
<button id="close">Close</button>
</div>
<code><pre>${htmlLog}</pre></code>`;
        if (translatedSource) {
          container.innerHTML += `<br /><h1>Translated Source</h1><br /><br /><code><pre>${translatedSource}</pre></code>`;
        }
        container.style.top = "0";
        container.style.left = "0";
        container.style.background = "white";
        container.style.position = "fixed";
        container.style.zIndex = "9999";
        container.style.maxWidth = "100vw";
        container.style.maxHeight = "100vh";
        container.style.overflowY = "auto";
        document.body.appendChild(container);
        const error = container.querySelector(".luma-compiler-log-error");
        error?.scrollIntoView();
        container.querySelector("button#close").onclick = () => {
          container.remove();
        };
        container.querySelector("button#copy").onclick = () => {
          navigator.clipboard.writeText(this.source);
        };
      }
      static defaultProps = {
        ...Resource.defaultProps,
        language: "auto",
        stage: void 0,
        source: "",
        sourceMap: null,
        entryPoint: "main",
        debugShaders: void 0
      };
    };
  }
});

// ../node_modules/@luma.gl/core/dist/adapter/resources/framebuffer.js
var Framebuffer;
var init_framebuffer = __esm({
  "../node_modules/@luma.gl/core/dist/adapter/resources/framebuffer.js"() {
    init_resource();
    init_texture();
    init_log();
    Framebuffer = class _Framebuffer extends Resource {
      get [Symbol.toStringTag]() {
        return "Framebuffer";
      }
      /** Width of all attachments in this framebuffer */
      width;
      /** Height of all attachments in this framebuffer */
      height;
      constructor(device, props = {}) {
        super(device, props, _Framebuffer.defaultProps);
        this.width = this.props.width;
        this.height = this.props.height;
      }
      /**
       * Create a copy of this framebuffer with new attached textures, with same props but of the specified size.
       * @note Does not copy contents of the attached textures.
       */
      clone(size) {
        const colorAttachments = this.colorAttachments.map((colorAttachment) => colorAttachment.texture.clone(size));
        const depthStencilAttachment = this.depthStencilAttachment && this.depthStencilAttachment.texture.clone(size);
        return this.device.createFramebuffer({
          ...this.props,
          ...size,
          colorAttachments,
          depthStencilAttachment
        });
      }
      resize(size) {
        let updateSize = !size;
        if (size) {
          const [width, height] = Array.isArray(size) ? size : [size.width, size.height];
          updateSize = updateSize || height !== this.height || width !== this.width;
          this.width = width;
          this.height = height;
        }
        if (updateSize) {
          log.log(2, `Resizing framebuffer ${this.id} to ${this.width}x${this.height}`)();
          this.resizeAttachments(this.width, this.height);
        }
      }
      /** Auto creates any textures */
      autoCreateAttachmentTextures() {
        if (this.props.colorAttachments.length === 0 && !this.props.depthStencilAttachment) {
          throw new Error("Framebuffer has noattachments");
        }
        this.colorAttachments = this.props.colorAttachments.map((attachment2, index) => {
          if (typeof attachment2 === "string") {
            const texture = this.createColorTexture(attachment2, index);
            this.attachResource(texture);
            return texture.view;
          }
          if (attachment2 instanceof Texture) {
            return attachment2.view;
          }
          return attachment2;
        });
        const attachment = this.props.depthStencilAttachment;
        if (attachment) {
          if (typeof attachment === "string") {
            const texture = this.createDepthStencilTexture(attachment);
            this.attachResource(texture);
            this.depthStencilAttachment = texture.view;
          } else if (attachment instanceof Texture) {
            this.depthStencilAttachment = attachment.view;
          } else {
            this.depthStencilAttachment = attachment;
          }
        }
      }
      /** Create a color texture */
      createColorTexture(format, index) {
        return this.device.createTexture({
          id: `${this.id}-color-attachment-${index}`,
          usage: Texture.RENDER_ATTACHMENT,
          format,
          width: this.width,
          height: this.height,
          // TODO deprecated? - luma.gl v8 compatibility
          sampler: {
            magFilter: "linear",
            minFilter: "linear"
          }
        });
      }
      /** Create depth stencil texture */
      createDepthStencilTexture(format) {
        return this.device.createTexture({
          id: `${this.id}-depth-stencil-attachment`,
          usage: Texture.RENDER_ATTACHMENT | Texture.SAMPLE,
          format,
          width: this.width,
          height: this.height
        });
      }
      /**
       * Default implementation of resize
       * Creates new textures with correct size for all attachments.
       * and destroys existing textures if owned
       */
      resizeAttachments(width, height) {
        this.colorAttachments.forEach((colorAttachment, i) => {
          const resizedTexture = colorAttachment.texture.clone({
            width,
            height
          });
          this.destroyAttachedResource(colorAttachment);
          this.colorAttachments[i] = resizedTexture.view;
          this.attachResource(resizedTexture.view);
        });
        if (this.depthStencilAttachment) {
          const resizedTexture = this.depthStencilAttachment.texture.clone({
            width,
            height
          });
          this.destroyAttachedResource(this.depthStencilAttachment);
          this.depthStencilAttachment = resizedTexture.view;
          this.attachResource(resizedTexture);
        }
        this.updateAttachments();
      }
      static defaultProps = {
        ...Resource.defaultProps,
        width: 1,
        height: 1,
        colorAttachments: [],
        // ['rgba8unorm'],
        depthStencilAttachment: null
        // 'depth24plus-stencil8'
      };
    };
  }
});

// ../node_modules/@luma.gl/core/dist/adapter/resources/render-pipeline.js
var RenderPipeline;
var init_render_pipeline = __esm({
  "../node_modules/@luma.gl/core/dist/adapter/resources/render-pipeline.js"() {
    init_resource();
    RenderPipeline = class _RenderPipeline extends Resource {
      get [Symbol.toStringTag]() {
        return "RenderPipeline";
      }
      /** The merged layout */
      shaderLayout;
      /** Buffer map describing buffer interleaving etc */
      bufferLayout;
      /** The linking status of the pipeline. 'pending' if linking is asynchronous, and on production */
      linkStatus = "pending";
      /** The hash of the pipeline */
      hash = "";
      /** Optional shared backend implementation */
      sharedRenderPipeline = null;
      /** Whether shader or pipeline compilation/linking is still in progress */
      get isPending() {
        return this.linkStatus === "pending" || this.vs.compilationStatus === "pending" || this.fs?.compilationStatus === "pending";
      }
      /** Whether shader or pipeline compilation/linking has failed */
      get isErrored() {
        return this.linkStatus === "error" || this.vs.compilationStatus === "error" || this.fs?.compilationStatus === "error";
      }
      constructor(device, props) {
        super(device, props, _RenderPipeline.defaultProps);
        this.shaderLayout = this.props.shaderLayout;
        this.bufferLayout = this.props.bufferLayout || [];
        this.sharedRenderPipeline = this.props._sharedRenderPipeline || null;
      }
      static defaultProps = {
        ...Resource.defaultProps,
        vs: null,
        vertexEntryPoint: "vertexMain",
        vsConstants: {},
        fs: null,
        fragmentEntryPoint: "fragmentMain",
        fsConstants: {},
        shaderLayout: null,
        bufferLayout: [],
        topology: "triangle-list",
        colorAttachmentFormats: void 0,
        depthStencilAttachmentFormat: void 0,
        parameters: {},
        varyings: void 0,
        bufferMode: void 0,
        disableWarnings: false,
        _sharedRenderPipeline: void 0,
        _uniformBlockLayouts: [],
        bindings: void 0,
        bindGroups: void 0
      };
    };
  }
});

// ../node_modules/@luma.gl/core/dist/adapter/resources/compute-pipeline.js
var ComputePipeline;
var init_compute_pipeline = __esm({
  "../node_modules/@luma.gl/core/dist/adapter/resources/compute-pipeline.js"() {
    init_resource();
    ComputePipeline = class _ComputePipeline extends Resource {
      get [Symbol.toStringTag]() {
        return "ComputePipeline";
      }
      hash = "";
      /** The merged shader layout */
      shaderLayout;
      constructor(device, props) {
        super(device, props, _ComputePipeline.defaultProps);
        this.shaderLayout = props.shaderLayout;
      }
      static defaultProps = {
        ...Resource.defaultProps,
        shader: void 0,
        entryPoint: void 0,
        constants: {},
        shaderLayout: void 0
      };
    };
  }
});

// ../node_modules/@luma.gl/core/dist/adapter-utils/bind-groups.js
function getShaderLayoutBinding(shaderLayout, bindingName, options) {
  const bindingLayout = shaderLayout.bindings.find((binding) => binding.name === bindingName || `${binding.name.toLocaleLowerCase()}uniforms` === bindingName.toLocaleLowerCase());
  if (!bindingLayout && !options?.ignoreWarnings) {
    log.warn(`Binding ${bindingName} not set: Not found in shader layout.`)();
  }
  return bindingLayout || null;
}
function normalizeBindingsByGroup(shaderLayout, bindingsOrBindGroups) {
  if (!bindingsOrBindGroups) {
    return {};
  }
  if (areBindingsGrouped(bindingsOrBindGroups)) {
    const bindGroups2 = bindingsOrBindGroups;
    return Object.fromEntries(Object.entries(bindGroups2).map(([group, bindings]) => [Number(group), { ...bindings }]));
  }
  const bindGroups = {};
  for (const [bindingName, binding] of Object.entries(bindingsOrBindGroups)) {
    const bindingLayout = getShaderLayoutBinding(shaderLayout, bindingName);
    const group = bindingLayout?.group ?? 0;
    bindGroups[group] ||= {};
    bindGroups[group][bindingName] = binding;
  }
  return bindGroups;
}
function areBindingsGrouped(bindingsOrBindGroups) {
  const keys = Object.keys(bindingsOrBindGroups);
  return keys.length > 0 && keys.every((key) => /^\d+$/.test(key));
}
var init_bind_groups = __esm({
  "../node_modules/@luma.gl/core/dist/adapter-utils/bind-groups.js"() {
    init_log();
  }
});

// ../node_modules/@luma.gl/core/dist/factories/bind-group-factory.js
function _getDefaultBindGroupFactory(device) {
  device._factories.bindGroupFactory ||= new BindGroupFactory(device);
  return device._factories.bindGroupFactory;
}
function getBindGroupIndicesUpToMax(bindings) {
  const maxGroup = bindings.reduce((highestGroup, binding) => Math.max(highestGroup, binding.group), -1);
  return Array.from({ length: maxGroup + 1 }, (_, group) => group);
}
function hasBindingsInGroup(bindings, group) {
  return bindings.some((binding) => binding.group === group);
}
function getBindGroupLabel(pipeline, shaderLayout, group) {
  const bindingNames = shaderLayout.bindings.filter((binding) => binding.group === group).sort((left, right) => left.location - right.location).map((binding) => binding.name);
  const bindingSuffix = bindingNames.length > 0 ? bindingNames.join(",") : "empty";
  return `${pipeline.id}/group${group}[${bindingSuffix}]`;
}
var BindGroupFactory;
var init_bind_group_factory = __esm({
  "../node_modules/@luma.gl/core/dist/factories/bind-group-factory.js"() {
    init_bind_groups();
    BindGroupFactory = class {
      device;
      _layoutCacheByPipeline = /* @__PURE__ */ new WeakMap();
      _bindGroupCacheByLayout = /* @__PURE__ */ new WeakMap();
      constructor(device) {
        this.device = device;
      }
      getBindGroups(pipeline, bindings, bindGroupCacheKeys) {
        if (this.device.type !== "webgpu" || pipeline.shaderLayout.bindings.length === 0) {
          return {};
        }
        const bindingsByGroup = normalizeBindingsByGroup(pipeline.shaderLayout, bindings);
        const resolvedBindGroups = {};
        for (const group of getBindGroupIndicesUpToMax(pipeline.shaderLayout.bindings)) {
          const groupBindings = bindingsByGroup[group];
          const bindGroupLayout = this._getBindGroupLayout(pipeline, group);
          const bindGroupLabel = getBindGroupLabel(pipeline, pipeline.shaderLayout, group);
          if (!groupBindings || Object.keys(groupBindings).length === 0) {
            if (!hasBindingsInGroup(pipeline.shaderLayout.bindings, group)) {
              resolvedBindGroups[group] = this._getEmptyBindGroup(bindGroupLayout, pipeline.shaderLayout, group, bindGroupLabel);
            }
            continue;
          }
          const bindGroupCacheKey = bindGroupCacheKeys?.[group];
          if (bindGroupCacheKey) {
            const layoutCache = this._getLayoutBindGroupCache(bindGroupLayout);
            if (layoutCache.bindGroupsBySource.has(bindGroupCacheKey)) {
              resolvedBindGroups[group] = layoutCache.bindGroupsBySource.get(bindGroupCacheKey) || null;
              continue;
            }
            const bindGroup = this.device._createBindGroupWebGPU(bindGroupLayout, pipeline.shaderLayout, groupBindings, group, bindGroupLabel);
            layoutCache.bindGroupsBySource.set(bindGroupCacheKey, bindGroup);
            resolvedBindGroups[group] = bindGroup;
          } else {
            resolvedBindGroups[group] = this.device._createBindGroupWebGPU(bindGroupLayout, pipeline.shaderLayout, groupBindings, group, bindGroupLabel);
          }
        }
        return resolvedBindGroups;
      }
      _getBindGroupLayout(pipeline, group) {
        let layoutCache = this._layoutCacheByPipeline.get(pipeline);
        if (!layoutCache) {
          layoutCache = {};
          this._layoutCacheByPipeline.set(pipeline, layoutCache);
        }
        layoutCache[group] ||= this.device._createBindGroupLayoutWebGPU(pipeline, group);
        return layoutCache[group];
      }
      _getEmptyBindGroup(bindGroupLayout, shaderLayout, group, label) {
        const layoutCache = this._getLayoutBindGroupCache(bindGroupLayout);
        layoutCache.emptyBindGroup ||= this.device._createBindGroupWebGPU(bindGroupLayout, shaderLayout, {}, group, label) || null;
        return layoutCache.emptyBindGroup;
      }
      _getLayoutBindGroupCache(bindGroupLayout) {
        let layoutCache = this._bindGroupCacheByLayout.get(bindGroupLayout);
        if (!layoutCache) {
          layoutCache = { bindGroupsBySource: /* @__PURE__ */ new WeakMap() };
          this._bindGroupCacheByLayout.set(bindGroupLayout, layoutCache);
        }
        return layoutCache;
      }
    };
  }
});

// ../node_modules/@luma.gl/core/dist/adapter/resources/render-pass.js
var RenderPass;
var init_render_pass = __esm({
  "../node_modules/@luma.gl/core/dist/adapter/resources/render-pass.js"() {
    init_resource();
    RenderPass = class _RenderPass extends Resource {
      /** TODO - should be [0, 0, 0, 0], update once deck.gl tests run clean */
      static defaultClearColor = [0, 0, 0, 1];
      /** Depth 1.0 represents the far plance */
      static defaultClearDepth = 1;
      /** Clears all stencil bits */
      static defaultClearStencil = 0;
      get [Symbol.toStringTag]() {
        return "RenderPass";
      }
      constructor(device, props, defaultProps = _RenderPass.defaultProps) {
        props = _RenderPass.normalizeProps(device, props);
        super(device, props, defaultProps);
      }
      static normalizeProps(device, props) {
        return props;
      }
      /** Default properties for RenderPass */
      static defaultProps = {
        ...Resource.defaultProps,
        framebuffer: null,
        resolveTargets: void 0,
        parameters: void 0,
        clearColor: _RenderPass.defaultClearColor,
        clearColors: void 0,
        clearDepth: _RenderPass.defaultClearDepth,
        clearStencil: _RenderPass.defaultClearStencil,
        depthReadOnly: false,
        stencilReadOnly: false,
        discard: false,
        occlusionQuerySet: void 0,
        timestampQuerySet: void 0,
        beginTimestampIndex: void 0,
        endTimestampIndex: void 0
      };
    };
  }
});

// ../node_modules/@luma.gl/core/dist/adapter/resources/render-bundle.js
function validateRenderBundleEncoderProps(props) {
  if (props.sampleCount !== void 0 && props.sampleCount !== 1) {
    throw new Error("RenderBundleEncoder currently only supports sampleCount 1");
  }
  const renderPassProps = props;
  const invalidPropNames = [
    renderPassProps.framebuffer !== void 0 && renderPassProps.framebuffer !== null ? "framebuffer" : null,
    renderPassProps.parameters !== void 0 ? "parameters" : null,
    renderPassProps.clearColor !== void 0 ? "clearColor" : null,
    renderPassProps.clearColors !== void 0 ? "clearColors" : null,
    renderPassProps.clearDepth !== void 0 ? "clearDepth" : null,
    renderPassProps.clearStencil !== void 0 ? "clearStencil" : null,
    renderPassProps.discard !== void 0 ? "discard" : null,
    renderPassProps.occlusionQuerySet !== void 0 ? "occlusionQuerySet" : null,
    renderPassProps.timestampQuerySet !== void 0 ? "timestampQuerySet" : null,
    renderPassProps.beginTimestampIndex !== void 0 ? "beginTimestampIndex" : null,
    renderPassProps.endTimestampIndex !== void 0 ? "endTimestampIndex" : null
  ].filter(Boolean);
  if (invalidPropNames.length > 0) {
    throw new Error(`RenderBundleEncoder does not support render pass props: ${invalidPropNames.join(", ")}`);
  }
}
function normalizeRenderBundleEncoderProps(device, props) {
  return {
    ...props,
    colorAttachmentFormats: props.colorAttachmentFormats ?? [device.preferredColorFormat],
    depthStencilAttachmentFormat: props.depthStencilAttachmentFormat === void 0 ? device.preferredDepthFormat : props.depthStencilAttachmentFormat
  };
}
var RenderBundle, RenderBundleEncoder;
var init_render_bundle = __esm({
  "../node_modules/@luma.gl/core/dist/adapter/resources/render-bundle.js"() {
    init_render_pass();
    init_resource();
    RenderBundle = class _RenderBundle extends Resource {
      get [Symbol.toStringTag]() {
        return "RenderBundle";
      }
      constructor(device, props) {
        super(device, props, _RenderBundle.defaultProps);
      }
      static defaultProps = {
        ...Resource.defaultProps
      };
    };
    RenderBundleEncoder = class _RenderBundleEncoder extends RenderPass {
      get [Symbol.toStringTag]() {
        return "RenderBundleEncoder";
      }
      getStatsName() {
        return "RenderBundleEncoder";
      }
      constructor(device, props = {}) {
        validateRenderBundleEncoderProps(props);
        super(device, normalizeRenderBundleEncoderProps(device, props), _RenderBundleEncoder.bundleDefaultProps);
      }
      /**
       * Render bundle encoders cannot be ended like render passes.
       * @throws Always throws. Call {@link RenderBundleEncoder.finish} instead.
       */
      end() {
        throw new Error("RenderBundleEncoder.end() is not supported; call finish() instead");
      }
      /**
       * Render bundle encoders do not support render-pass dynamic state.
       * @throws Always throws.
       */
      setParameters(_parameters) {
        throw new Error("RenderBundleEncoder.setParameters() is not supported");
      }
      /**
       * Render bundle encoders cannot begin occlusion queries.
       * @throws Always throws.
       */
      beginOcclusionQuery(_queryIndex) {
        throw new Error("RenderBundleEncoder.beginOcclusionQuery() is not supported");
      }
      /**
       * Render bundle encoders cannot end occlusion queries.
       * @throws Always throws.
       */
      endOcclusionQuery() {
        throw new Error("RenderBundleEncoder.endOcclusionQuery() is not supported");
      }
      static bundleDefaultProps = {
        ...RenderPass.defaultProps,
        colorAttachmentFormats: void 0,
        depthStencilAttachmentFormat: void 0,
        sampleCount: 1,
        depthReadOnly: false,
        stencilReadOnly: false
      };
    };
  }
});

// ../node_modules/@luma.gl/core/dist/adapter/resources/compute-pass.js
var ComputePass;
var init_compute_pass = __esm({
  "../node_modules/@luma.gl/core/dist/adapter/resources/compute-pass.js"() {
    init_resource();
    ComputePass = class _ComputePass extends Resource {
      constructor(device, props) {
        super(device, props, _ComputePass.defaultProps);
      }
      static defaultProps = {
        ...Resource.defaultProps,
        timestampQuerySet: void 0,
        beginTimestampIndex: void 0,
        endTimestampIndex: void 0
      };
      get [Symbol.toStringTag]() {
        return "ComputePass";
      }
    };
  }
});

// ../node_modules/@luma.gl/core/dist/adapter/resources/command-encoder.js
var CommandEncoder;
var init_command_encoder = __esm({
  "../node_modules/@luma.gl/core/dist/adapter/resources/command-encoder.js"() {
    init_resource();
    CommandEncoder = class _CommandEncoder extends Resource {
      get [Symbol.toStringTag]() {
        return "CommandEncoder";
      }
      _timeProfilingQuerySet = null;
      _timeProfilingSlotCount = 0;
      _gpuTimeMs;
      constructor(device, props) {
        super(device, props, _CommandEncoder.defaultProps);
        this._timeProfilingQuerySet = props.timeProfilingQuerySet ?? null;
        this._timeProfilingSlotCount = 0;
        this._gpuTimeMs = void 0;
      }
      /**
       * Reads all resolved timestamp pairs on the current profiler query set and caches the sum
       * as milliseconds on this encoder.
       */
      async resolveTimeProfilingQuerySet() {
        this._gpuTimeMs = void 0;
        if (!this._timeProfilingQuerySet) {
          return;
        }
        const pairCount = Math.floor(this._timeProfilingSlotCount / 2);
        if (pairCount <= 0) {
          return;
        }
        const queryCount = pairCount * 2;
        const results = await this._timeProfilingQuerySet.readResults({
          firstQuery: 0,
          queryCount
        });
        let totalDurationNanoseconds = 0n;
        for (let queryIndex = 0; queryIndex < queryCount; queryIndex += 2) {
          totalDurationNanoseconds += results[queryIndex + 1] - results[queryIndex];
        }
        this._gpuTimeMs = Number(totalDurationNanoseconds) / 1e6;
      }
      /** Returns the number of query slots consumed by automatic pass profiling on this encoder. */
      getTimeProfilingSlotCount() {
        return this._timeProfilingSlotCount;
      }
      getTimeProfilingQuerySet() {
        return this._timeProfilingQuerySet;
      }
      /** Internal helper for auto-assigning timestamp slots to render/compute passes on this encoder. */
      _applyTimeProfilingToPassProps(props) {
        const passProps = props || {};
        if (!this._supportsTimestampQueries() || !this._timeProfilingQuerySet) {
          return passProps;
        }
        if (passProps.timestampQuerySet !== void 0 || passProps.beginTimestampIndex !== void 0 || passProps.endTimestampIndex !== void 0) {
          return passProps;
        }
        const beginTimestampIndex = this._timeProfilingSlotCount;
        if (beginTimestampIndex + 1 >= this._timeProfilingQuerySet.props.count) {
          return passProps;
        }
        this._timeProfilingSlotCount += 2;
        return {
          ...passProps,
          timestampQuerySet: this._timeProfilingQuerySet,
          beginTimestampIndex,
          endTimestampIndex: beginTimestampIndex + 1
        };
      }
      _supportsTimestampQueries() {
        return this.device.features.has("timestamp-query");
      }
      // TODO - luma.gl has these on the device, should we align with WebGPU API?
      // beginRenderPass(GPURenderPassDescriptor descriptor): GPURenderPassEncoder;
      // beginComputePass(optional GPUComputePassDescriptor descriptor = {}): GPUComputePassEncoder;
      static defaultProps = {
        ...Resource.defaultProps,
        measureExecutionTime: void 0,
        timeProfilingQuerySet: void 0
      };
    };
  }
});

// ../node_modules/@luma.gl/core/dist/adapter/resources/command-buffer.js
var CommandBuffer;
var init_command_buffer = __esm({
  "../node_modules/@luma.gl/core/dist/adapter/resources/command-buffer.js"() {
    init_resource();
    CommandBuffer = class _CommandBuffer extends Resource {
      get [Symbol.toStringTag]() {
        return "CommandBuffer";
      }
      constructor(device, props) {
        super(device, props, _CommandBuffer.defaultProps);
      }
      static defaultProps = {
        ...Resource.defaultProps
      };
    };
  }
});

// ../node_modules/@luma.gl/core/dist/adapter/resources/vertex-array.js
var VertexArray;
var init_vertex_array = __esm({
  "../node_modules/@luma.gl/core/dist/adapter/resources/vertex-array.js"() {
    init_resource();
    VertexArray = class _VertexArray extends Resource {
      static defaultProps = {
        ...Resource.defaultProps,
        shaderLayout: void 0,
        bufferLayout: []
      };
      get [Symbol.toStringTag]() {
        return "VertexArray";
      }
      /** Max number of vertex attributes */
      maxVertexAttributes;
      /** Index buffer */
      indexBuffer = null;
      /** Buffers or constants indexed by backend-defined buffer slot or attribute location. */
      attributes;
      /**
       * Creates a backend-agnostic vertex-array container.
       * @param device The device that owns the vertex array.
       * @param props Vertex-array initialization properties.
       */
      constructor(device, props) {
        super(device, props, _VertexArray.defaultProps);
        this.maxVertexAttributes = device.limits.maxVertexAttributes;
        this.attributes = new Array(this.maxVertexAttributes).fill(null);
      }
      /** Returns the backend-defined slot for a logical buffer name, if known. */
      getBufferSlot(bufferName) {
        return null;
      }
      /** Returns a draw-blocking validation error, or null if this vertex array can be drawn. */
      getDrawValidationError() {
        return null;
      }
      // DEPRECATED METHODS
      /** @deprecated Set constant attributes (WebGL only) */
      setConstantWebGL(location, value) {
        this.device.reportError(new Error("constant attributes not supported"), this)();
      }
    };
  }
});

// ../node_modules/@luma.gl/core/dist/adapter/resources/query-set.js
var QuerySet;
var init_query_set = __esm({
  "../node_modules/@luma.gl/core/dist/adapter/resources/query-set.js"() {
    init_resource();
    QuerySet = class _QuerySet extends Resource {
      get [Symbol.toStringTag]() {
        return "QuerySet";
      }
      constructor(device, props) {
        super(device, props, _QuerySet.defaultProps);
      }
      static defaultProps = {
        ...Resource.defaultProps,
        type: void 0,
        count: void 0
      };
    };
  }
});

// ../node_modules/@luma.gl/core/dist/adapter/resources/fence.js
var Fence;
var init_fence = __esm({
  "../node_modules/@luma.gl/core/dist/adapter/resources/fence.js"() {
    init_resource();
    Fence = class _Fence extends Resource {
      static defaultProps = {
        ...Resource.defaultProps
      };
      get [Symbol.toStringTag]() {
        return "Fence";
      }
      constructor(device, props = {}) {
        super(device, props, _Fence.defaultProps);
      }
    };
  }
});

// ../node_modules/@luma.gl/core/dist/adapter/resources/pipeline-layout.js
var PipelineLayout;
var init_pipeline_layout = __esm({
  "../node_modules/@luma.gl/core/dist/adapter/resources/pipeline-layout.js"() {
    init_resource();
    PipelineLayout = class _PipelineLayout extends Resource {
      get [Symbol.toStringTag]() {
        return "PipelineLayout";
      }
      constructor(device, props) {
        super(device, props, _PipelineLayout.defaultProps);
      }
      static defaultProps = {
        ...Resource.defaultProps,
        shaderLayout: {
          attributes: [],
          bindings: []
        }
      };
    };
  }
});

// ../node_modules/@luma.gl/core/dist/shadertypes/shader-types/shader-type-decoder.js
function getVariableShaderTypeInfo(format) {
  const resolvedFormat = resolveVariableShaderTypeAlias(format);
  const decoded = UNIFORM_FORMATS[resolvedFormat];
  if (!decoded) {
    throw new Error(`Unsupported variable shader type: ${format}`);
  }
  return decoded;
}
function getAttributeShaderTypeInfo(attributeType) {
  const resolvedAttributeType = resolveAttributeShaderTypeAlias(attributeType);
  const decoded = TYPE_INFO[resolvedAttributeType];
  if (!decoded) {
    throw new Error(`Unsupported attribute shader type: ${attributeType}`);
  }
  const [primitiveType, components] = decoded;
  const integer = primitiveType === "i32" || primitiveType === "u32";
  const signed = primitiveType !== "u32";
  const byteLength = PRIMITIVE_TYPE_SIZES[primitiveType] * components;
  return {
    primitiveType,
    components,
    byteLength,
    integer,
    signed
  };
}
function makeShaderAttributeType(primitiveType, components) {
  return components === 1 ? primitiveType : `vec${components}<${primitiveType}>`;
}
function resolveAttributeShaderTypeAlias(alias) {
  return WGSL_ATTRIBUTE_TYPE_ALIAS_MAP[alias] || alias;
}
function resolveVariableShaderTypeAlias(alias) {
  return WGSL_VARIABLE_TYPE_ALIAS_MAP[alias] || alias;
}
var ShaderTypeDecoder, shaderTypeDecoder, PRIMITIVE_TYPE_SIZES, TYPE_INFO, UNIFORM_FORMATS, WGSL_ATTRIBUTE_TYPE_ALIAS_MAP, WGSL_VARIABLE_TYPE_ALIAS_MAP;
var init_shader_type_decoder = __esm({
  "../node_modules/@luma.gl/core/dist/shadertypes/shader-types/shader-type-decoder.js"() {
    ShaderTypeDecoder = class {
      getVariableShaderTypeInfo(format) {
        return getVariableShaderTypeInfo(format);
      }
      getAttributeShaderTypeInfo(attributeType) {
        return getAttributeShaderTypeInfo(attributeType);
      }
      makeShaderAttributeType(primitiveType, components) {
        return makeShaderAttributeType(primitiveType, components);
      }
      resolveAttributeShaderTypeAlias(alias) {
        return resolveAttributeShaderTypeAlias(alias);
      }
      resolveVariableShaderTypeAlias(alias) {
        return resolveVariableShaderTypeAlias(alias);
      }
    };
    shaderTypeDecoder = new ShaderTypeDecoder();
    PRIMITIVE_TYPE_SIZES = {
      f32: 4,
      f16: 2,
      i32: 4,
      u32: 4
      // 'bool-webgl': 4,
    };
    TYPE_INFO = {
      f32: ["f32", 1],
      "vec2<f32>": ["f32", 2],
      "vec3<f32>": ["f32", 3],
      "vec4<f32>": ["f32", 4],
      f16: ["f16", 1],
      "vec2<f16>": ["f16", 2],
      "vec3<f16>": ["f16", 3],
      "vec4<f16>": ["f16", 4],
      i32: ["i32", 1],
      "vec2<i32>": ["i32", 2],
      "vec3<i32>": ["i32", 3],
      "vec4<i32>": ["i32", 4],
      u32: ["u32", 1],
      "vec2<u32>": ["u32", 2],
      "vec3<u32>": ["u32", 3],
      "vec4<u32>": ["u32", 4]
    };
    UNIFORM_FORMATS = {
      f32: { type: "f32", components: 1 },
      f16: { type: "f16", components: 1 },
      i32: { type: "i32", components: 1 },
      u32: { type: "u32", components: 1 },
      // 'bool-webgl': {type: 'bool-webgl', components: 1},
      "vec2<f32>": { type: "f32", components: 2 },
      "vec3<f32>": { type: "f32", components: 3 },
      "vec4<f32>": { type: "f32", components: 4 },
      "vec2<f16>": { type: "f16", components: 2 },
      "vec3<f16>": { type: "f16", components: 3 },
      "vec4<f16>": { type: "f16", components: 4 },
      "vec2<i32>": { type: "i32", components: 2 },
      "vec3<i32>": { type: "i32", components: 3 },
      "vec4<i32>": { type: "i32", components: 4 },
      "vec2<u32>": { type: "u32", components: 2 },
      "vec3<u32>": { type: "u32", components: 3 },
      "vec4<u32>": { type: "u32", components: 4 },
      "mat2x2<f32>": { type: "f32", components: 4 },
      "mat2x3<f32>": { type: "f32", components: 6 },
      "mat2x4<f32>": { type: "f32", components: 8 },
      "mat3x2<f32>": { type: "f32", components: 6 },
      "mat3x3<f32>": { type: "f32", components: 9 },
      "mat3x4<f32>": { type: "f32", components: 12 },
      "mat4x2<f32>": { type: "f32", components: 8 },
      "mat4x3<f32>": { type: "f32", components: 12 },
      "mat4x4<f32>": { type: "f32", components: 16 },
      "mat2x2<f16>": { type: "f16", components: 4 },
      "mat2x3<f16>": { type: "f16", components: 6 },
      "mat2x4<f16>": { type: "f16", components: 8 },
      "mat3x2<f16>": { type: "f16", components: 6 },
      "mat3x3<f16>": { type: "f16", components: 9 },
      "mat3x4<f16>": { type: "f16", components: 12 },
      "mat4x2<f16>": { type: "f16", components: 8 },
      "mat4x3<f16>": { type: "f16", components: 12 },
      "mat4x4<f16>": { type: "f16", components: 16 },
      "mat2x2<i32>": { type: "i32", components: 4 },
      "mat2x3<i32>": { type: "i32", components: 6 },
      "mat2x4<i32>": { type: "i32", components: 8 },
      "mat3x2<i32>": { type: "i32", components: 6 },
      "mat3x3<i32>": { type: "i32", components: 9 },
      "mat3x4<i32>": { type: "i32", components: 12 },
      "mat4x2<i32>": { type: "i32", components: 8 },
      "mat4x3<i32>": { type: "i32", components: 12 },
      "mat4x4<i32>": { type: "i32", components: 16 },
      "mat2x2<u32>": { type: "u32", components: 4 },
      "mat2x3<u32>": { type: "u32", components: 6 },
      "mat2x4<u32>": { type: "u32", components: 8 },
      "mat3x2<u32>": { type: "u32", components: 6 },
      "mat3x3<u32>": { type: "u32", components: 9 },
      "mat3x4<u32>": { type: "u32", components: 12 },
      "mat4x2<u32>": { type: "u32", components: 8 },
      "mat4x3<u32>": { type: "u32", components: 12 },
      "mat4x4<u32>": { type: "u32", components: 16 }
    };
    WGSL_ATTRIBUTE_TYPE_ALIAS_MAP = {
      vec2i: "vec2<i32>",
      vec3i: "vec3<i32>",
      vec4i: "vec4<i32>",
      vec2u: "vec2<u32>",
      vec3u: "vec3<u32>",
      vec4u: "vec4<u32>",
      vec2f: "vec2<f32>",
      vec3f: "vec3<f32>",
      vec4f: "vec4<f32>",
      // Requires the f16 extension.
      vec2h: "vec2<f16>",
      vec3h: "vec3<f16>",
      vec4h: "vec4<f16>"
    };
    WGSL_VARIABLE_TYPE_ALIAS_MAP = {
      vec2i: "vec2<i32>",
      vec3i: "vec3<i32>",
      vec4i: "vec4<i32>",
      vec2u: "vec2<u32>",
      vec3u: "vec3<u32>",
      vec4u: "vec4<u32>",
      vec2f: "vec2<f32>",
      vec3f: "vec3<f32>",
      vec4f: "vec4<f32>",
      vec2h: "vec2<f16>",
      vec3h: "vec3<f16>",
      vec4h: "vec4<f16>",
      mat2x2f: "mat2x2<f32>",
      mat2x3f: "mat2x3<f32>",
      mat2x4f: "mat2x4<f32>",
      mat3x2f: "mat3x2<f32>",
      mat3x3f: "mat3x3<f32>",
      mat3x4f: "mat3x4<f32>",
      mat4x2f: "mat4x2<f32>",
      mat4x3f: "mat4x3<f32>",
      mat4x4f: "mat4x4<f32>",
      mat2x2i: "mat2x2<i32>",
      mat2x3i: "mat2x3<i32>",
      mat2x4i: "mat2x4<i32>",
      mat3x2i: "mat3x2<i32>",
      mat3x3i: "mat3x3<i32>",
      mat3x4i: "mat3x4<i32>",
      mat4x2i: "mat4x2<i32>",
      mat4x3i: "mat4x3<i32>",
      mat4x4i: "mat4x4<i32>",
      mat2x2u: "mat2x2<u32>",
      mat2x3u: "mat2x3<u32>",
      mat2x4u: "mat2x4<u32>",
      mat3x2u: "mat3x2<u32>",
      mat3x3u: "mat3x3<u32>",
      mat3x4u: "mat3x4<u32>",
      mat4x2u: "mat4x2<u32>",
      mat4x3u: "mat4x3<u32>",
      mat4x4u: "mat4x4<u32>",
      mat2x2h: "mat2x2<f16>",
      mat2x3h: "mat2x3<f16>",
      mat2x4h: "mat2x4<f16>",
      mat3x2h: "mat3x2<f16>",
      mat3x3h: "mat3x3<f16>",
      mat3x4h: "mat3x4<f16>",
      mat4x2h: "mat4x2<f16>",
      mat4x3h: "mat4x3<f16>",
      mat4x4h: "mat4x4<f16>"
    };
  }
});

// ../node_modules/@luma.gl/core/dist/adapter-utils/buffer-layout-utils.js
function getBufferLayoutAttributeNames(bufferLayout) {
  return bufferLayout.attributes ? bufferLayout.attributes.map((layout) => layout.attribute) : [bufferLayout.name];
}
function getMinimumAttributeLocation(locations) {
  let minLocation = Infinity;
  for (const location of locations) {
    if (location !== void 0) {
      minLocation = Math.min(minLocation, location);
    }
  }
  return minLocation;
}
function getLogicalBufferSlots(shaderLayout, bufferLayout) {
  const usedAttributes = /* @__PURE__ */ new Set();
  const bufferSlots = {};
  let bufferSlot = 0;
  for (const mapping of bufferLayout) {
    for (const attributeName of getBufferLayoutAttributeNames(mapping)) {
      usedAttributes.add(attributeName);
    }
    bufferSlots[mapping.name] = bufferSlot++;
  }
  for (const attribute of shaderLayout.attributes) {
    if (!usedAttributes.has(attribute.name)) {
      bufferSlots[attribute.name] = bufferSlot++;
    }
  }
  return bufferSlots;
}
function resolveLogicalAttributeMappings(shaderLayout, bufferLayout, options) {
  validateBufferLayouts(bufferLayout);
  const bufferMappingsByAttribute = /* @__PURE__ */ new Map();
  for (const layout of bufferLayout) {
    const byteStride = getBufferLayoutByteStride(layout);
    if (layout.attributes) {
      for (const attributeMapping of layout.attributes) {
        if (!bufferMappingsByAttribute.has(attributeMapping.attribute)) {
          bufferMappingsByAttribute.set(attributeMapping.attribute, {
            bufferName: layout.name,
            stepMode: layout.stepMode,
            vertexFormat: attributeMapping.format,
            byteOffset: attributeMapping.byteOffset,
            byteStride
          });
        }
      }
    } else if (layout.format && !bufferMappingsByAttribute.has(layout.name)) {
      bufferMappingsByAttribute.set(layout.name, {
        bufferName: layout.name,
        stepMode: layout.stepMode,
        vertexFormat: layout.format,
        byteOffset: 0,
        byteStride
      });
    }
  }
  return shaderLayout.attributes.map((attribute) => {
    const bufferMapping = bufferMappingsByAttribute.get(attribute.name);
    if (!bufferMapping && options?.warnOnMissingBufferLayout) {
      log.warn(`layout for attribute "${attribute.name}" not present in buffer layout`)();
    }
    const attributeTypeInfo = shaderTypeDecoder.getAttributeShaderTypeInfo(attribute.type);
    const vertexFormat = bufferMapping?.vertexFormat || vertexFormatDecoder.getCompatibleVertexFormat(attributeTypeInfo);
    return {
      attributeName: attribute.name,
      bufferName: bufferMapping?.bufferName || attribute.name,
      location: attribute.location,
      vertexFormat,
      byteOffset: bufferMapping?.byteOffset ?? 0,
      byteStride: bufferMapping?.byteStride ?? vertexFormatDecoder.getVertexFormatInfo(vertexFormat).byteLength,
      stepMode: bufferMapping?.stepMode || attribute.stepMode || (attribute.name.startsWith("instance") ? "instance" : "vertex")
    };
  }).sort((mappingA, mappingB) => mappingA.location - mappingB.location);
}
function validateBufferLayouts(bufferLayouts) {
  for (const bufferLayout of bufferLayouts) {
    if (bufferLayout.attributes && bufferLayout.format || !bufferLayout.attributes && !bufferLayout.format) {
      log.warn(`BufferLayout ${bufferLayout.name} must have either 'attributes' or 'format' field`)();
    }
  }
}
function getBufferLayoutByteStride(bufferLayout) {
  if (typeof bufferLayout.byteStride === "number") {
    return bufferLayout.byteStride;
  }
  if (bufferLayout.attributes) {
    let packedByteStride = 0;
    for (const attributeMapping of bufferLayout.attributes) {
      packedByteStride += vertexFormatDecoder.getVertexFormatInfo(attributeMapping.format).byteLength;
    }
    return packedByteStride;
  }
  return vertexFormatDecoder.getVertexFormatInfo(bufferLayout.format).byteLength;
}
var init_buffer_layout_utils = __esm({
  "../node_modules/@luma.gl/core/dist/adapter-utils/buffer-layout-utils.js"() {
    init_log();
    init_shader_type_decoder();
    init_vertex_format_decoder();
  }
});

// ../node_modules/@luma.gl/core/dist/index.js
var init_dist4 = __esm({
  "../node_modules/@luma.gl/core/dist/index.js"() {
    init_adapter();
    init_device();
    init_canvas_context();
    init_presentation_context();
    init_buffer();
    init_texture();
    init_texture_view();
    init_external_texture();
    init_shader();
    init_sampler();
    init_framebuffer();
    init_render_pipeline();
    init_bind_group_factory();
    init_render_pass();
    init_render_bundle();
    init_compute_pipeline();
    init_compute_pass();
    init_command_encoder();
    init_command_buffer();
    init_vertex_array();
    init_query_set();
    init_fence();
    init_pipeline_layout();
    init_texture_format_decoder();
    init_log();
    init_bind_groups();
    init_assert2();
    init_buffer_layout_utils();
  }
});

// ../node_modules/@luma.gl/webgpu/dist/adapter/resources/webgpu-buffer.js
var WebGPUBuffer;
var init_webgpu_buffer = __esm({
  "../node_modules/@luma.gl/webgpu/dist/adapter/resources/webgpu-buffer.js"() {
    init_dist4();
    WebGPUBuffer = class _WebGPUBuffer extends Buffer2 {
      device;
      handle;
      byteLength;
      paddedByteLength;
      constructor(device, props) {
        super(device, props);
        this.device = device;
        this.byteLength = props.byteLength || props.data?.byteLength || 0;
        this.paddedByteLength = Math.ceil(this.byteLength / 4) * 4;
        const mappedAtCreation = Boolean(this.props.onMapped || props.data);
        const size = this.paddedByteLength;
        this.device.pushErrorScope("out-of-memory");
        this.device.pushErrorScope("validation");
        const suppliedHandle = this.props.handle;
        this.handle = suppliedHandle || this.device.handle.createBuffer({
          label: this.props.id,
          // usage defaults to vertex
          usage: this.props.usage || GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST,
          mappedAtCreation,
          size
        });
        this.device.popErrorScope((error) => {
          this.device.reportError(new Error(`${this} creation failed ${error.message}`), this)();
          this.device.debug();
        });
        this.device.popErrorScope((error) => {
          this.device.reportError(new Error(`${this} out of memory: ${error.message}`), this)();
          this.device.debug();
        });
        this.device.pushErrorScope("validation");
        if (props.data || props.onMapped) {
          try {
            const arrayBuffer = this.handle.getMappedRange();
            if (props.data) {
              const typedArray = props.data;
              new typedArray.constructor(arrayBuffer).set(typedArray);
            } else {
              props.onMapped?.(arrayBuffer, "mapped");
            }
          } finally {
            this.handle.unmap();
          }
        }
        this.device.popErrorScope((error) => {
          this.device.reportError(new Error(`${this} creation failed ${error.message}`), this)();
          this.device.debug();
        });
        if (!this.props.handle) {
          this.trackAllocatedMemory(size);
        } else {
          this.trackReferencedMemory(size, "Buffer");
        }
      }
      destroy() {
        if (!this.destroyed && this.handle) {
          this.removeStats();
          if (!this.props.handle) {
            this.trackDeallocatedMemory();
            this.handle.destroy();
          } else {
            this.trackDeallocatedReferencedMemory("Buffer");
          }
          this.destroyed = true;
          this.handle = null;
        }
      }
      write(data, byteOffset = 0) {
        const arrayBuffer = ArrayBuffer.isView(data) ? data.buffer : data;
        const dataByteOffset = ArrayBuffer.isView(data) ? data.byteOffset : 0;
        this.device.pushErrorScope("validation");
        this.device.handle.queue.writeBuffer(this.handle, byteOffset, arrayBuffer, dataByteOffset, data.byteLength);
        this.device.popErrorScope((error) => {
          this.device.reportError(new Error(`${this}.write() ${error.message}`), this)();
          this.device.debug();
        });
      }
      async mapAndWriteAsync(callback, byteOffset = 0, byteLength = this.byteLength - byteOffset) {
        const alignedByteLength = Math.ceil(byteLength / 4) * 4;
        const isMappable = (this.usage & Buffer2.MAP_WRITE) !== 0;
        const mappableBuffer = !isMappable ? this._getMappableBuffer(Buffer2.MAP_WRITE | Buffer2.COPY_SRC, 0, this.paddedByteLength) : null;
        const writeBuffer = mappableBuffer || this;
        this.device.pushErrorScope("validation");
        try {
          await this.device.handle.queue.onSubmittedWorkDone();
          await writeBuffer.handle.mapAsync(GPUMapMode.WRITE, byteOffset, alignedByteLength);
          const mappedRange = writeBuffer.handle.getMappedRange(byteOffset, alignedByteLength);
          const arrayBuffer = mappedRange.slice(0, byteLength);
          await callback(arrayBuffer, "mapped");
          new Uint8Array(mappedRange).set(new Uint8Array(arrayBuffer), 0);
          writeBuffer.handle.unmap();
          if (mappableBuffer) {
            this._copyBuffer(mappableBuffer, byteOffset, alignedByteLength);
          }
        } finally {
          this.device.popErrorScope((error) => {
            this.device.reportError(new Error(`${this}.mapAndWriteAsync() ${error.message}`), this)();
            this.device.debug();
          });
          mappableBuffer?.destroy();
        }
      }
      async readAsync(byteOffset = 0, byteLength = this.byteLength - byteOffset) {
        return this.mapAndReadAsync((arrayBuffer) => new Uint8Array(arrayBuffer.slice(0)), byteOffset, byteLength);
      }
      async mapAndReadAsync(callback, byteOffset = 0, byteLength = this.byteLength - byteOffset) {
        const requestedEnd = byteOffset + byteLength;
        if (requestedEnd > this.byteLength) {
          throw new Error("Mapping range exceeds buffer size");
        }
        let mappedByteOffset = byteOffset;
        let mappedByteLength = byteLength;
        let sliceByteOffset = 0;
        let lifetime = "mapped";
        if (byteOffset % 8 !== 0 || byteLength % 4 !== 0) {
          mappedByteOffset = Math.floor(byteOffset / 8) * 8;
          const alignedEnd = Math.ceil(requestedEnd / 4) * 4;
          mappedByteLength = alignedEnd - mappedByteOffset;
          sliceByteOffset = byteOffset - mappedByteOffset;
          lifetime = "copied";
        }
        if (mappedByteOffset + mappedByteLength > this.paddedByteLength) {
          throw new Error("Mapping range exceeds buffer size");
        }
        const isMappable = (this.usage & Buffer2.MAP_READ) !== 0;
        const mappableBuffer = !isMappable ? this._getMappableBuffer(Buffer2.MAP_READ | Buffer2.COPY_DST, 0, this.paddedByteLength) : null;
        const readBuffer = mappableBuffer || this;
        this.device.pushErrorScope("validation");
        try {
          await this.device.handle.queue.onSubmittedWorkDone();
          if (mappableBuffer) {
            mappableBuffer._copyBuffer(this, mappedByteOffset, mappedByteLength);
          }
          await readBuffer.handle.mapAsync(GPUMapMode.READ, mappedByteOffset, mappedByteLength);
          const arrayBuffer = readBuffer.handle.getMappedRange(mappedByteOffset, mappedByteLength);
          const mappedRange = lifetime === "mapped" ? arrayBuffer : arrayBuffer.slice(sliceByteOffset, sliceByteOffset + byteLength);
          const result = await callback(mappedRange, lifetime);
          readBuffer.handle.unmap();
          return result;
        } finally {
          this.device.popErrorScope((error) => {
            this.device.reportError(new Error(`${this}.mapAndReadAsync() ${error.message}`), this)();
            this.device.debug();
          });
          mappableBuffer?.destroy();
        }
      }
      readSyncWebGL(byteOffset, byteLength) {
        throw new Error("Not implemented");
      }
      // INTERNAL METHODS
      /**
       * @todo - A small set of mappable buffers could be cached on the device,
       * however this goes against the goal of keeping core as a thin GPU API layer.
       */
      _getMappableBuffer(usage, byteOffset, byteLength) {
        log.warn(`${this} is not readable, creating a temporary Buffer`);
        const readableBuffer = new _WebGPUBuffer(this.device, { usage, byteLength });
        return readableBuffer;
      }
      _copyBuffer(sourceBuffer, byteOffset = 0, byteLength = this.byteLength) {
        this.device.pushErrorScope("validation");
        const commandEncoder = this.device.handle.createCommandEncoder();
        commandEncoder.copyBufferToBuffer(sourceBuffer.handle, byteOffset, this.handle, byteOffset, byteLength);
        this.device.handle.queue.submit([commandEncoder.finish()]);
        this.device.popErrorScope((error) => {
          this.device.reportError(new Error(`${this}._getReadableBuffer() ${error.message}`), this)();
          this.device.debug();
        });
      }
    };
  }
});

// ../node_modules/@luma.gl/webgpu/dist/adapter/helpers/convert-texture-format.js
function getWebGPUTextureFormat(format) {
  if (format.includes("webgl")) {
    throw new Error("webgl-only format");
  }
  return format;
}
var init_convert_texture_format = __esm({
  "../node_modules/@luma.gl/webgpu/dist/adapter/helpers/convert-texture-format.js"() {
  }
});

// ../node_modules/@luma.gl/webgpu/dist/adapter/resources/webgpu-sampler.js
var WebGPUSampler;
var init_webgpu_sampler = __esm({
  "../node_modules/@luma.gl/webgpu/dist/adapter/resources/webgpu-sampler.js"() {
    init_dist4();
    WebGPUSampler = class extends Sampler {
      device;
      handle;
      constructor(device, props) {
        super(device, props);
        this.device = device;
        const samplerDescriptor = {
          ...this.props,
          mipmapFilter: void 0
        };
        if (props.type !== "comparison-sampler") {
          delete samplerDescriptor.compare;
        }
        if (props.mipmapFilter && props.mipmapFilter !== "none") {
          samplerDescriptor.mipmapFilter = props.mipmapFilter;
        }
        this.handle = props.handle || this.device.handle.createSampler(samplerDescriptor);
        this.handle.label = this.props.id;
      }
      destroy() {
        if (this.destroyed) {
          return;
        }
        this.destroyResource();
        this.handle = null;
      }
    };
  }
});

// ../node_modules/@luma.gl/webgpu/dist/adapter/helpers/cpu-hotspot-profiler.js
function getCpuHotspotProfiler2(owner) {
  const profiler = owner.userData[CPU_HOTSPOT_PROFILER_MODULE2];
  return profiler?.enabled ? profiler : null;
}
function getCpuHotspotSubmitReason(owner) {
  return owner.userData[CPU_HOTSPOT_SUBMIT_REASON] || null;
}
function setCpuHotspotSubmitReason(owner, submitReason) {
  owner.userData[CPU_HOTSPOT_SUBMIT_REASON] = submitReason;
}
function getTimestamp2() {
  return globalThis.performance?.now?.() ?? Date.now();
}
var CPU_HOTSPOT_PROFILER_MODULE2, CPU_HOTSPOT_SUBMIT_REASON;
var init_cpu_hotspot_profiler = __esm({
  "../node_modules/@luma.gl/webgpu/dist/adapter/helpers/cpu-hotspot-profiler.js"() {
    CPU_HOTSPOT_PROFILER_MODULE2 = "cpu-hotspot-profiler";
    CPU_HOTSPOT_SUBMIT_REASON = "cpu-hotspot-submit-reason";
  }
});

// ../node_modules/@luma.gl/webgpu/dist/adapter/resources/webgpu-texture-view.js
var WebGPUTextureView;
var init_webgpu_texture_view = __esm({
  "../node_modules/@luma.gl/webgpu/dist/adapter/resources/webgpu-texture-view.js"() {
    init_dist4();
    init_cpu_hotspot_profiler();
    WebGPUTextureView = class extends TextureView {
      device;
      handle;
      texture;
      constructor(device, props) {
        super(device, props);
        this.device = device;
        this.texture = props.texture;
        this.device.pushErrorScope("validation");
        this.handle = this.texture.handle.createView({
          format: this.props.format || this.texture.format,
          dimension: this.props.dimension || this.texture.dimension,
          aspect: this.props.aspect,
          baseMipLevel: this.props.baseMipLevel,
          mipLevelCount: this.props.mipLevelCount,
          baseArrayLayer: this.props.baseArrayLayer,
          arrayLayerCount: this.props.arrayLayerCount
        });
        this.device.popErrorScope((error) => {
          this.device.reportError(new Error(`TextureView constructor: ${error.message}`), this)();
          this.device.debug();
        });
        this.handle.label = this.props.id;
      }
      destroy() {
        if (this.destroyed) {
          return;
        }
        this.destroyResource();
        this.handle = null;
      }
      /**
       * Internal-only hook for the cached CanvasContext/PresentationContext swapchain path.
       * Rebuilds the default view when the per-frame canvas texture handle changes, without
       * replacing the long-lived luma.gl wrapper object.
       */
      _reinitialize(texture) {
        this.texture = texture;
        const profiler = getCpuHotspotProfiler2(this.device);
        this.device.pushErrorScope("validation");
        const createViewStartTime = profiler ? getTimestamp2() : 0;
        const handle = this.texture.handle.createView({
          format: this.props.format || this.texture.format,
          dimension: this.props.dimension || this.texture.dimension,
          aspect: this.props.aspect,
          baseMipLevel: this.props.baseMipLevel,
          mipLevelCount: this.props.mipLevelCount,
          baseArrayLayer: this.props.baseArrayLayer,
          arrayLayerCount: this.props.arrayLayerCount
        });
        if (profiler) {
          profiler.textureViewReinitializeCount = (profiler.textureViewReinitializeCount || 0) + 1;
          profiler.textureViewReinitializeTimeMs = (profiler.textureViewReinitializeTimeMs || 0) + (getTimestamp2() - createViewStartTime);
        }
        this.device.popErrorScope((error) => {
          this.device.reportError(new Error(`TextureView constructor: ${error.message}`), this)();
          this.device.debug();
        });
        handle.label = this.props.id;
        this.handle = handle;
      }
    };
  }
});

// ../node_modules/@luma.gl/webgpu/dist/adapter/resources/webgpu-texture.js
function getExternalImageData(options) {
  const canvas = typeof OffscreenCanvas !== "undefined" ? new OffscreenCanvas(options.width, options.height) : typeof document !== "undefined" ? document.createElement("canvas") : null;
  if (!canvas) {
    return null;
  }
  canvas.width = options.width;
  canvas.height = options.height;
  const context = canvas.getContext("2d");
  if (!context) {
    return null;
  }
  try {
    if (typeof ImageData !== "undefined" && options.image instanceof ImageData) {
      context.putImageData(options.image, -options.sourceX, -options.sourceY);
    } else {
      context.drawImage(options.image, options.sourceX, options.sourceY, options.width, options.height, 0, 0, options.width, options.height);
    }
    const data = context.getImageData(0, 0, options.width, options.height).data;
    if (options.premultipliedAlpha) {
      premultiplyAlpha(data);
    }
    return data;
  } catch {
    return null;
  }
}
function premultiplyAlpha(data) {
  for (let index = 0; index < data.length; index += 4) {
    const alpha = data[index + 3] / 255;
    data[index] *= alpha;
    data[index + 1] *= alpha;
    data[index + 2] *= alpha;
  }
}
var WebGPUTexture;
var init_webgpu_texture = __esm({
  "../node_modules/@luma.gl/webgpu/dist/adapter/resources/webgpu-texture.js"() {
    init_dist4();
    init_convert_texture_format();
    init_webgpu_sampler();
    init_webgpu_texture_view();
    WebGPUTexture = class extends Texture {
      device;
      handle;
      sampler;
      view;
      _allocatedByteLength = 0;
      constructor(device, props) {
        super(device, props, { byteAlignment: 256 });
        this.device = device;
        if (props.sampler instanceof WebGPUSampler) {
          this.sampler = props.sampler;
        } else if (props.sampler === void 0) {
          this.sampler = this.device.getDefaultSampler();
        } else {
          this.sampler = new WebGPUSampler(this.device, props.sampler || {});
          this.attachResource(this.sampler);
        }
        this.device.pushErrorScope("out-of-memory");
        this.device.pushErrorScope("validation");
        const suppliedHandle = this.props.handle;
        this.handle = suppliedHandle || this.device.handle.createTexture({
          label: this.id,
          size: {
            width: this.width,
            height: this.height,
            depthOrArrayLayers: this.depth
          },
          usage: this.props.usage || Texture.TEXTURE | Texture.COPY_DST,
          dimension: this.baseDimension,
          format: getWebGPUTextureFormat(this.format),
          mipLevelCount: this.mipLevels,
          sampleCount: this.props.samples
        });
        this.device.popErrorScope((error) => {
          this.device.reportError(new Error(`${this} constructor: ${error.message}`), this)();
          this.device.debug();
        });
        this.device.popErrorScope((error) => {
          this.device.reportError(new Error(`${this} out of memory: ${error.message}`), this)();
          this.device.debug();
        });
        if (this.props.handle) {
          if (!this.isHandleBorrowed) {
            this.handle.label ||= this.id;
          }
          this.width = this.handle.width;
          this.height = this.handle.height;
        }
        const { handle: _textureHandle, ...textureProps } = this.props;
        const { handle: _viewHandle, ...textureViewProps } = this.props.view || {};
        this.view = new WebGPUTextureView(this.device, {
          ...textureProps,
          ...textureViewProps,
          texture: this,
          mipLevelCount: this.props.view?.mipLevelCount ?? this.mipLevels,
          // Note: arrayLayerCount controls the view of array textures, but does not apply to 3d texture depths
          arrayLayerCount: this.props.view?.arrayLayerCount ?? (this.dimension !== "3d" ? this.depth : 1)
        });
        this.attachResource(this.view);
        this._initializeData(props.data);
        this._allocatedByteLength = this.getAllocatedByteLength();
        if (!this.props.handle) {
          this.trackAllocatedMemory(this._allocatedByteLength, "Texture");
        } else {
          this.trackReferencedMemory(this._allocatedByteLength, "Texture");
        }
      }
      destroy() {
        if (this.destroyed) {
          return;
        }
        if (!this.props.handle && this.handle) {
          this.trackDeallocatedMemory("Texture");
          this.handle.destroy();
        } else if (this.handle) {
          this.trackDeallocatedReferencedMemory("Texture");
        }
        this.destroyResource();
        this.handle = null;
      }
      createView(props) {
        return new WebGPUTextureView(this.device, {
          ...props,
          texture: this
        });
      }
      copyExternalImage(options_) {
        const options = this._normalizeCopyExternalImageOptions(options_);
        if (this.device.info.gpuType === "cpu" && this._copyExternalImageData(options)) {
          return { width: options.width, height: options.height };
        }
        this.device.pushErrorScope("validation");
        try {
          this.device.handle.queue.copyExternalImageToTexture(
            // source: GPUImageCopyExternalImage
            {
              source: options.image,
              origin: [options.sourceX, options.sourceY],
              flipY: false
              // options.flipY
            },
            // destination: GPUImageCopyTextureTagged
            {
              texture: this.handle,
              origin: [options.x, options.y, options.z],
              mipLevel: options.mipLevel,
              aspect: options.aspect,
              colorSpace: options.colorSpace,
              premultipliedAlpha: options.premultipliedAlpha
            },
            // copySize: GPUExtent3D
            [options.width, options.height, options.depth]
            // depth is always 1 for 2D textures
          );
        } catch (error) {
          this.device.popErrorScope(() => {
          });
          if (!(error instanceof TypeError) || !this._copyExternalImageData(options)) {
            throw error;
          }
          return { width: options.width, height: options.height };
        }
        this.device.popErrorScope((error) => {
          this.device.reportError(new Error(`copyExternalImage: ${error.message}`), this)();
          this.device.debug();
        });
        return { width: options.width, height: options.height };
      }
      _copyExternalImageData(options) {
        if (this.format !== "rgba8unorm" && this.format !== "rgba8unorm-srgb" || options.depth !== 1 || options.aspect !== "all") {
          return false;
        }
        const data = getExternalImageData(options);
        if (!data) {
          return false;
        }
        this.writeData(data, {
          x: options.x,
          y: options.y,
          z: options.z,
          width: options.width,
          height: options.height,
          depthOrArrayLayers: 1,
          mipLevel: options.mipLevel,
          aspect: options.aspect
        });
        return true;
      }
      copyElementImage(options_) {
        const options = this._normalizeCopyElementImageOptions(options_);
        const queue = this.device.handle.queue;
        if (typeof queue.copyElementImageToTexture !== "function") {
          throw new Error(`${this} copyElementImage is not supported by this WebGPU implementation`);
        }
        this.device.pushErrorScope("validation");
        queue.copyElementImageToTexture({
          source: options.element,
          sx: options.sourceX,
          sy: options.sourceY,
          swidth: options.sourceWidth ?? options.width,
          sheight: options.sourceHeight ?? options.height
        }, {
          destination: {
            texture: this.handle,
            origin: [options.x, options.y, options.z],
            mipLevel: options.mipLevel,
            aspect: options.aspect,
            colorSpace: options.colorSpace,
            premultipliedAlpha: options.premultipliedAlpha
          },
          width: options.width,
          height: options.height
        });
        this.device.popErrorScope((error) => {
          this.device.reportError(new Error(`copyElementImage: ${error.message}`), this)();
          this.device.debug();
        });
        return { width: options.width, height: options.height };
      }
      generateMipmapsWebGL() {
        log.warn(`${this}: generateMipmaps not supported in WebGPU`)();
      }
      getImageDataLayout(options) {
        return {
          byteLength: 0,
          bytesPerRow: 0,
          rowsPerImage: 0
        };
      }
      readBuffer(options = {}, buffer) {
        if (!buffer) {
          throw new Error(`${this} readBuffer requires a destination buffer`);
        }
        const { x, y, z, width, height, depthOrArrayLayers, mipLevel, aspect } = this._getSupportedColorReadOptions(options);
        const byteOffset = options.byteOffset ?? 0;
        const layout = this.computeMemoryLayout({ width, height, depthOrArrayLayers, mipLevel });
        const { byteLength } = layout;
        if (buffer.byteLength < byteOffset + byteLength) {
          throw new Error(`${this} readBuffer target is too small (${buffer.byteLength} < ${byteOffset + byteLength})`);
        }
        const gpuDevice = this.device.handle;
        this.device.pushErrorScope("validation");
        const commandEncoder = gpuDevice.createCommandEncoder();
        this.copyToBuffer(commandEncoder, { x, y, z, width, height, depthOrArrayLayers, mipLevel, aspect, byteOffset }, buffer);
        const commandBuffer = commandEncoder.finish();
        this.device.handle.queue.submit([commandBuffer]);
        this.device.popErrorScope((error) => {
          this.device.reportError(new Error(`${this} readBuffer: ${error.message}`), this)();
          this.device.debug();
        });
        return buffer;
      }
      async readDataAsync(options = {}) {
        throw new Error(`${this} readDataAsync is deprecated; use readBuffer() with an explicit destination buffer or DynamicTexture.readAsync()`);
      }
      copyToBuffer(commandEncoder, options = {}, buffer) {
        const { byteOffset = 0, bytesPerRow: requestedBytesPerRow, rowsPerImage: requestedRowsPerImage, ...textureReadOptions } = options;
        const { x, y, z, width, height, depthOrArrayLayers, mipLevel, aspect } = this._getSupportedColorReadOptions(textureReadOptions);
        const layout = this.computeMemoryLayout({ width, height, depthOrArrayLayers, mipLevel });
        const effectiveBytesPerRow = requestedBytesPerRow ?? layout.bytesPerRow;
        const effectiveRowsPerImage = requestedRowsPerImage ?? layout.rowsPerImage;
        const webgpuBuffer = buffer;
        commandEncoder.copyTextureToBuffer({
          texture: this.handle,
          origin: { x, y, z },
          mipLevel,
          aspect
        }, {
          buffer: webgpuBuffer.handle,
          offset: byteOffset,
          bytesPerRow: effectiveBytesPerRow,
          rowsPerImage: effectiveRowsPerImage
        }, {
          width,
          height,
          depthOrArrayLayers
        });
      }
      writeBuffer(buffer, options_ = {}) {
        const options = this._normalizeTextureWriteOptions(options_);
        const { x, y, z, width, height, depthOrArrayLayers, mipLevel, aspect, byteOffset, bytesPerRow, rowsPerImage } = options;
        const gpuDevice = this.device.handle;
        this.device.pushErrorScope("validation");
        const commandEncoder = gpuDevice.createCommandEncoder();
        commandEncoder.copyBufferToTexture({
          buffer: buffer.handle,
          offset: byteOffset,
          bytesPerRow,
          rowsPerImage
        }, {
          texture: this.handle,
          origin: { x, y, z },
          mipLevel,
          aspect
        }, { width, height, depthOrArrayLayers });
        const commandBuffer = commandEncoder.finish();
        this.device.handle.queue.submit([commandBuffer]);
        this.device.popErrorScope((error) => {
          this.device.reportError(new Error(`${this} writeBuffer: ${error.message}`), this)();
          this.device.debug();
        });
      }
      writeData(data, options_ = {}) {
        const device = this.device;
        const options = this._normalizeTextureWriteOptions(options_);
        const { x, y, z, width, height, depthOrArrayLayers, mipLevel, aspect, byteOffset } = options;
        const source = data;
        const formatInfo = this.device.getTextureFormatInfo(this.format);
        const packedSourceLayout = textureFormatDecoder.computeMemoryLayout({
          format: this.format,
          width,
          height,
          depth: depthOrArrayLayers,
          byteAlignment: 1
        });
        const bytesPerRow = options_.bytesPerRow ?? packedSourceLayout.bytesPerRow;
        const rowsPerImage = options_.rowsPerImage ?? packedSourceLayout.rowsPerImage;
        let copyWidth = width;
        let copyHeight = height;
        if (formatInfo.compressed) {
          const blockWidth = formatInfo.blockWidth || 1;
          const blockHeight = formatInfo.blockHeight || 1;
          copyWidth = Math.ceil(width / blockWidth) * blockWidth;
          copyHeight = Math.ceil(height / blockHeight) * blockHeight;
        }
        this.device.pushErrorScope("validation");
        device.handle.queue.writeTexture({
          texture: this.handle,
          mipLevel,
          aspect,
          origin: { x, y, z }
        }, source, {
          offset: byteOffset,
          bytesPerRow,
          rowsPerImage
        }, { width: copyWidth, height: copyHeight, depthOrArrayLayers });
        this.device.popErrorScope((error) => {
          this.device.reportError(new Error(`${this} writeData: ${error.message}`), this)();
          this.device.debug();
        });
      }
      /**
       * Internal-only hook for the cached CanvasContext/PresentationContext swapchain path.
       * Rebinds this handle-backed texture wrapper to the current per-frame canvas texture
       * without allocating a new luma.gl Texture or TextureView wrapper.
       */
      _reinitialize(handle, props) {
        const nextWidth = props?.width ?? handle.width ?? this.width;
        const nextHeight = props?.height ?? handle.height ?? this.height;
        const nextDepth = props?.depth ?? this.depth;
        const nextFormat = props?.format ?? this.format;
        const allocationMayHaveChanged = nextWidth !== this.width || nextHeight !== this.height || nextDepth !== this.depth || nextFormat !== this.format;
        if (!this.isHandleBorrowed) {
          handle.label ||= this.id;
        }
        this.handle = handle;
        this.width = nextWidth;
        this.height = nextHeight;
        if (props?.depth !== void 0) {
          this.depth = nextDepth;
        }
        if (props?.format !== void 0) {
          this.format = nextFormat;
        }
        this.props.handle = handle;
        if (props?.width !== void 0) {
          this.props.width = props.width;
        }
        if (props?.height !== void 0) {
          this.props.height = props.height;
        }
        if (props?.depth !== void 0) {
          this.props.depth = props.depth;
        }
        if (props?.format !== void 0) {
          this.props.format = props.format;
        }
        if (allocationMayHaveChanged) {
          const nextAllocation = this.getAllocatedByteLength();
          if (nextAllocation !== this._allocatedByteLength) {
            this._allocatedByteLength = nextAllocation;
            this.trackReferencedMemory(nextAllocation, "Texture");
          }
        }
        this.view._reinitialize(this);
      }
    };
  }
});

// ../node_modules/@luma.gl/webgpu/dist/adapter/resources/webgpu-external-texture.js
var WebGPUExternalTexture;
var init_webgpu_external_texture = __esm({
  "../node_modules/@luma.gl/webgpu/dist/adapter/resources/webgpu-external-texture.js"() {
    init_dist4();
    init_webgpu_sampler();
    WebGPUExternalTexture = class extends ExternalTexture {
      /** Device that imported or borrowed this external texture binding. */
      device;
      /** Acquired or borrowed WebGPU external texture handle. */
      handle;
      /** Default sampler used for paired `${name}Sampler` shader bindings. */
      sampler;
      /**
       * Creates one acquired or handle-backed WebGPU external texture binding.
       * @param device Device that owns the import operation.
       * @param props Source, handle, dimensions, and default sampler for this binding snapshot.
       */
      constructor(device, props) {
        super(device, props);
        this.device = device;
        if (!this.props.handle && !this.props.source) {
          throw new Error(`${this} requires source or handle`);
        }
        if (this.props.handle && !this.props.source && (this.width <= 0 || this.height <= 0)) {
          throw new Error(`${this} handle-backed external textures require width and height`);
        }
        const suppliedHandle = this.props.handle;
        this.handle = suppliedHandle || this.device.handle.importExternalTexture({
          source: this.props.source,
          colorSpace: this.props.colorSpace
        });
        this.setSampler(this.props.sampler);
      }
      /** Invalidates this wrapper without manually destroying browser-owned external data. */
      destroy() {
        if (this.destroyed) {
          return;
        }
        this.destroyResource();
        this.handle = null;
      }
      /**
       * Replaces the default paired shader sampler.
       * @param sampler Existing WebGPU sampler or sampler properties to create.
       */
      setSampler(sampler) {
        this.sampler = sampler instanceof WebGPUSampler ? sampler : new WebGPUSampler(this.device, sampler);
        return this;
      }
    };
  }
});

// ../node_modules/@luma.gl/webgpu/dist/adapter/resources/webgpu-shader.js
var WebGPUShader;
var init_webgpu_shader = __esm({
  "../node_modules/@luma.gl/webgpu/dist/adapter/resources/webgpu-shader.js"() {
    init_dist4();
    WebGPUShader = class extends Shader {
      device;
      handle;
      constructor(device, props) {
        super(device, props);
        this.device = device;
        const isGLSL = props.source.includes("#version");
        if (this.props.language === "glsl" || isGLSL) {
          throw new Error("GLSL shaders are not supported in WebGPU");
        }
        this.device.pushErrorScope("validation");
        const suppliedHandle = this.props.handle;
        this.handle = suppliedHandle || this.device.handle.createShaderModule({ code: props.source });
        this.device.popErrorScope((error) => {
          this.device.reportError(new Error(`${this} creation failed:
"${error.message}"`), this, this.props.source)();
          this.device.debug();
        });
        this.handle.label = this.props.id;
        this._checkCompilationError();
      }
      get asyncCompilationStatus() {
        return this.getCompilationInfo().then(() => this.compilationStatus);
      }
      async _checkCompilationError() {
        const shaderLog = await this.getCompilationInfo();
        const hasErrors = Boolean(shaderLog.find((msg) => msg.type === "error"));
        this.compilationStatus = hasErrors ? "error" : "success";
        this.debugShader();
        if (this.compilationStatus === "error") {
          this.device.reportError(new Error(`Shader compilation error`), this, shaderLog)();
          this.device.debug();
        }
      }
      destroy() {
        this.handle = null;
      }
      /** Returns compilation info for this shader */
      async getCompilationInfo() {
        const handle = this.handle;
        if (!handle) {
          return [];
        }
        let compilationInfo;
        try {
          compilationInfo = await handle.getCompilationInfo();
        } catch (error) {
          if (this.device.shouldIgnoreDroppedInstanceError(error, "getCompilationInfo")) {
            return [];
          }
          throw error;
        }
        return compilationInfo.messages;
      }
    };
  }
});

// ../node_modules/@luma.gl/webgpu/dist/adapter/helpers/webgpu-parameters.js
function addDepthStencil(descriptor) {
  descriptor.depthStencil = descriptor.depthStencil || {
    // required, set something
    format: "depth24plus",
    stencilFront: {},
    stencilBack: {},
    // TODO can this cause trouble? Should we set to WebGPU defaults? Are there defaults?
    depthWriteEnabled: false,
    depthCompare: "less-equal"
  };
  return descriptor.depthStencil;
}
function addDepthStencilFront(descriptor) {
  const depthStencil = addDepthStencil(descriptor);
  return depthStencil.stencilFront;
}
function addDepthStencilBack(descriptor) {
  const depthStencil = addDepthStencil(descriptor);
  return depthStencil.stencilBack;
}
function notSupported(key, value, descriptor) {
  log.warn(`${key} parameter not supported in WebGPU`)();
}
function applyParametersToRenderPipelineDescriptor(pipelineDescriptor, parameters = {}) {
  Object.assign(pipelineDescriptor, { ...DEFAULT_PIPELINE_DESCRIPTOR, ...pipelineDescriptor });
  setParameters(pipelineDescriptor, parameters);
}
function setParameters(pipelineDescriptor, parameters) {
  for (const [key, value] of Object.entries(parameters)) {
    if (value === void 0) {
      continue;
    }
    const setterFunction = PARAMETER_TABLE[key];
    if (setterFunction) {
      setterFunction(key, value, pipelineDescriptor);
    } else {
      log.error(`Illegal parameter ${key} in WebGPU`)();
    }
  }
}
function addColorState(descriptor, attachment) {
  descriptor.fragment.targets = descriptor.fragment?.targets || [];
  if (!Array.isArray(descriptor.fragment?.targets)) {
    log.warn("parameters: no targets array")();
  }
  if (descriptor.fragment?.targets?.length === 0) {
    descriptor.fragment.targets?.push({});
  }
  return descriptor.fragment?.targets?.[0];
}
function addBlendState(descriptor, attachment) {
  const target = addColorState(descriptor, attachment);
  target.blend = target.blend || { color: {}, alpha: {} };
  return target.blend;
}
var PARAMETER_TABLE, DEFAULT_PIPELINE_DESCRIPTOR;
var init_webgpu_parameters = __esm({
  "../node_modules/@luma.gl/webgpu/dist/adapter/helpers/webgpu-parameters.js"() {
    init_dist4();
    PARAMETER_TABLE = {
      // RASTERIZATION PARAMETERS
      cullMode: (_, value, descriptor) => {
        descriptor.primitive = descriptor.primitive || {};
        descriptor.primitive.cullMode = value;
      },
      frontFace: (_, value, descriptor) => {
        descriptor.primitive = descriptor.primitive || {};
        descriptor.primitive.frontFace = value;
      },
      // DEPTH
      depthWriteEnabled: (_, value, descriptor) => {
        if (value) {
          const depthStencil = addDepthStencil(descriptor);
          depthStencil.depthWriteEnabled = value;
        }
      },
      depthCompare: (_, value, descriptor) => {
        const depthStencil = addDepthStencil(descriptor);
        depthStencil.depthCompare = value;
      },
      depthFormat: (_, value, descriptor) => {
        const depthStencil = addDepthStencil(descriptor);
        depthStencil.format = value;
      },
      clearDepth: notSupported,
      depthBias: (_, value, descriptor) => {
        const depthStencil = addDepthStencil(descriptor);
        depthStencil.depthBias = value;
      },
      depthBiasSlopeScale: (_, value, descriptor) => {
        const depthStencil = addDepthStencil(descriptor);
        depthStencil.depthBiasSlopeScale = value;
      },
      depthBiasClamp: (_, value, descriptor) => {
        const depthStencil = addDepthStencil(descriptor);
        depthStencil.depthBiasClamp = value;
      },
      // STENCIL
      stencilReadMask: (_, value, descriptor) => {
        const depthStencil = addDepthStencil(descriptor);
        depthStencil.stencilReadMask = value;
      },
      stencilWriteMask: (_, value, descriptor) => {
        const depthStencil = addDepthStencil(descriptor);
        depthStencil.stencilWriteMask = value;
      },
      stencilCompare: (_, value, descriptor) => {
        const stencilFront = addDepthStencilFront(descriptor);
        const stencilBack = addDepthStencilBack(descriptor);
        stencilFront.compare = value;
        stencilBack.compare = value;
      },
      stencilPassOperation: (_, value, descriptor) => {
        const stencilFront = addDepthStencilFront(descriptor);
        const stencilBack = addDepthStencilBack(descriptor);
        stencilFront.passOp = value;
        stencilBack.passOp = value;
      },
      stencilFailOperation: (_, value, descriptor) => {
        const stencilFront = addDepthStencilFront(descriptor);
        const stencilBack = addDepthStencilBack(descriptor);
        stencilFront.failOp = value;
        stencilBack.failOp = value;
      },
      stencilDepthFailOperation: (_, value, descriptor) => {
        const stencilFront = addDepthStencilFront(descriptor);
        const stencilBack = addDepthStencilBack(descriptor);
        stencilFront.depthFailOp = value;
        stencilBack.depthFailOp = value;
      },
      // MULTISAMPLE
      sampleCount: (_, value, descriptor) => {
        descriptor.multisample = descriptor.multisample || {};
        descriptor.multisample.count = value;
      },
      sampleMask: (_, value, descriptor) => {
        descriptor.multisample = descriptor.multisample || {};
        descriptor.multisample.mask = value;
      },
      sampleAlphaToCoverageEnabled: (_, value, descriptor) => {
        descriptor.multisample = descriptor.multisample || {};
        descriptor.multisample.alphaToCoverageEnabled = value;
      },
      // COLOR
      colorMask: (_, value, descriptor) => {
        const target = addColorState(descriptor, 0);
        target.writeMask = value;
      },
      blend: (_, value, descriptor) => {
        if (value) {
          addBlendState(descriptor, 0);
        }
      },
      blendColorOperation: (_, value, descriptor) => {
        const blend = addBlendState(descriptor, 0);
        blend.color = blend.color || {};
        blend.color.operation = value;
      },
      blendColorSrcFactor: (_, value, descriptor) => {
        const blend = addBlendState(descriptor, 0);
        blend.color = blend.color || {};
        blend.color.srcFactor = value;
      },
      blendColorDstFactor: (_, value, descriptor) => {
        const blend = addBlendState(descriptor, 0);
        blend.color.dstFactor = value;
      },
      blendAlphaOperation: (_, value, descriptor) => {
        const blend = addBlendState(descriptor, 0);
        blend.alpha = blend.alpha || {};
        blend.alpha.operation = value;
      },
      blendAlphaSrcFactor: (_, value, descriptor) => {
        const blend = addBlendState(descriptor, 0);
        blend.alpha = blend.alpha || {};
        blend.alpha.srcFactor = value;
      },
      blendAlphaDstFactor: (_, value, descriptor) => {
        const blend = addBlendState(descriptor, 0);
        blend.alpha = blend.alpha || {};
        blend.alpha.dstFactor = value;
      },
      unclippedDepth: notSupported,
      provokingVertex: notSupported,
      polygonMode: notSupported,
      polygonOffsetLine: notSupported,
      clipDistance0: notSupported,
      clipDistance1: notSupported,
      clipDistance2: notSupported,
      clipDistance3: notSupported,
      clipDistance4: notSupported,
      clipDistance5: notSupported,
      clipDistance6: notSupported,
      clipDistance7: notSupported
    };
    DEFAULT_PIPELINE_DESCRIPTOR = {
      // depthStencil: {
      //   stencilFront: {},
      //   stencilBack: {},
      //   // depthWriteEnabled: true,
      //   // depthCompare: 'less',
      //   // format: 'depth24plus-stencil8',
      // },
      primitive: {
        cullMode: "back",
        topology: "triangle-list"
      },
      vertex: {
        module: void 0,
        entryPoint: "main"
      },
      fragment: {
        module: void 0,
        entryPoint: "main",
        targets: [
          // { format: props.color0Format || 'bgra8unorm' }
        ]
      },
      layout: "auto"
    };
  }
});

// ../node_modules/@luma.gl/webgpu/dist/adapter/helpers/get-vertex-buffer-layout.js
function getWebGPUVertexFormat(format) {
  if (format.endsWith("-webgl")) {
    throw new Error(`WebGPU does not support vertex format ${format}`);
  }
  return format;
}
function getVertexBufferLayout(shaderLayout, bufferLayout) {
  return resolveVertexBufferLayouts(shaderLayout, bufferLayout).vertexBufferLayouts;
}
function resolveVertexBufferLayouts(shaderLayout, bufferLayout) {
  const logicalMappings = resolveLogicalAttributeMappings(shaderLayout, bufferLayout);
  const resolvedLayouts = [];
  for (const [bufferName, mappings] of Object.entries(groupMappingsByBuffer(logicalMappings))) {
    const stepMode = mappings[0]?.stepMode || "vertex";
    const attributesByBindingOffset = /* @__PURE__ */ new Map();
    for (const mapping of mappings) {
      const resolvedByteStride = getResolvedByteStride(mapping);
      const bindingOffset = resolvedByteStride > 0 ? Math.floor(mapping.byteOffset / resolvedByteStride) * resolvedByteStride : 0;
      const localOffset = mapping.byteOffset - bindingOffset;
      const vertexAttributes = attributesByBindingOffset.get(bindingOffset) || [];
      vertexAttributes.push({
        format: getWebGPUVertexFormat(mapping.vertexFormat),
        offset: localOffset,
        shaderLocation: mapping.location
      });
      attributesByBindingOffset.set(bindingOffset, vertexAttributes);
    }
    for (const [bindingOffset, vertexAttributes] of Array.from(attributesByBindingOffset.entries()).sort(([bindingOffsetA], [bindingOffsetB]) => bindingOffsetA - bindingOffsetB)) {
      resolvedLayouts.push({
        bufferName,
        bindingOffset,
        minShaderLocation: getMinimumAttributeLocation(vertexAttributes.map((attribute) => attribute.shaderLocation)),
        vertexBufferLayout: {
          arrayStride: getResolvedByteStride(mappings[0]),
          stepMode,
          attributes: vertexAttributes
        }
      });
    }
  }
  resolvedLayouts.sort((a, b) => a.minShaderLocation - b.minShaderLocation);
  return {
    vertexBufferLayouts: resolvedLayouts.map((layout) => layout.vertexBufferLayout),
    resolvedSlots: resolvedLayouts.map((layout, shaderSlot) => ({
      bufferName: layout.bufferName,
      shaderSlot,
      bindingOffset: layout.bindingOffset
    }))
  };
}
function getBufferSlots(shaderLayout, bufferLayout) {
  return getLogicalBufferSlots(shaderLayout, bufferLayout);
}
function groupMappingsByBuffer(logicalMappings) {
  const mappingsByBuffer = {};
  for (const mapping of logicalMappings) {
    if (!mappingsByBuffer[mapping.bufferName]) {
      mappingsByBuffer[mapping.bufferName] = [];
    }
    mappingsByBuffer[mapping.bufferName].push(mapping);
  }
  return mappingsByBuffer;
}
function getResolvedByteStride(mapping) {
  return mapping.byteStride;
}
var init_get_vertex_buffer_layout = __esm({
  "../node_modules/@luma.gl/webgpu/dist/adapter/helpers/get-vertex-buffer-layout.js"() {
    init_dist4();
  }
});

// ../node_modules/@luma.gl/webgpu/dist/adapter/resources/webgpu-render-pipeline.js
function createBindGroupCacheKeys(bindingsByGroup) {
  const bindGroupCacheKeys = {};
  for (const [groupKey, groupBindings] of Object.entries(bindingsByGroup)) {
    if (groupBindings && Object.keys(groupBindings).length > 0) {
      bindGroupCacheKeys[Number(groupKey)] = {};
    }
  }
  return bindGroupCacheKeys;
}
var WebGPURenderPipeline;
var init_webgpu_render_pipeline = __esm({
  "../node_modules/@luma.gl/webgpu/dist/adapter/resources/webgpu-render-pipeline.js"() {
    init_dist4();
    init_webgpu_parameters();
    init_convert_texture_format();
    init_get_vertex_buffer_layout();
    WebGPURenderPipeline = class extends RenderPipeline {
      device;
      handle;
      descriptor;
      vs;
      fs = null;
      /** Compatibility path for direct pipeline.setBindings() usage */
      _bindingsByGroup;
      _bindGroupCacheKeysByGroup = {};
      get [Symbol.toStringTag]() {
        return "WebGPURenderPipeline";
      }
      constructor(device, props) {
        super(device, props);
        this.device = device;
        if (!this.shaderLayout) {
          const inferredShaderLayout = this.device.getShaderLayout(props.vs.source, {
            vertexEntryPoint: this.props.vertexEntryPoint
          });
          assert2(inferredShaderLayout);
          this.shaderLayout = inferredShaderLayout;
        }
        this.handle = this.props.handle;
        let descriptor = null;
        let validationPromise = null;
        if (!this.handle) {
          descriptor = this._getRenderPipelineDescriptor();
          log.groupCollapsed(1, `new WebGPURenderPipeline(${this.id})`)();
          log.probe(1, JSON.stringify(descriptor, null, 2))();
          log.groupEnd(1)();
          this.device.pushErrorScope("validation");
          this.handle = this.device.handle.createRenderPipeline(descriptor);
          validationPromise = this.device.popErrorScope((error) => {
            this.linkStatus = "error";
            this.device.reportError(new Error(`${this} creation failed:
"${error.message}"`), this)();
            this.device.debug();
          });
        }
        this.descriptor = descriptor;
        this.handle.label = this.props.id;
        this.linkStatus = validationPromise ? "pending" : "success";
        validationPromise?.then(() => {
          if (this.linkStatus !== "error") {
            this.linkStatus = "success";
          }
        });
        this.vs = props.vs;
        this.fs = props.fs;
        this._bindingsByGroup = props.bindGroups || normalizeBindingsByGroup(this.shaderLayout, props.bindings);
        this._bindGroupCacheKeysByGroup = createBindGroupCacheKeys(this._bindingsByGroup);
      }
      destroy() {
        this.handle = null;
      }
      /** @deprecated Set bindings on RenderPass instead. Will be removed in the next major release. */
      setBindings(bindings) {
        const nextBindingsByGroup = normalizeBindingsByGroup(this.shaderLayout, bindings);
        for (const [groupKey, groupBindings] of Object.entries(nextBindingsByGroup)) {
          const group = Number(groupKey);
          for (const [name, binding] of Object.entries(groupBindings || {})) {
            const currentGroupBindings = this._bindingsByGroup[group] || {};
            if (currentGroupBindings[name] !== binding) {
              if (!this._bindingsByGroup[group] || this._bindingsByGroup[group] === currentGroupBindings) {
                this._bindingsByGroup[group] = { ...currentGroupBindings };
              }
              this._bindingsByGroup[group][name] = binding;
              this._bindGroupCacheKeysByGroup[group] = {};
            }
          }
        }
      }
      /** @deprecated Use RenderPass command methods instead. */
      draw(options) {
        if (this.isErrored) {
          log.info(2, `RenderPipeline:${this.id}.draw() aborted - pipeline initialization failed`)();
          return false;
        }
        const webgpuRenderPass = options.renderPass;
        const hasExplicitBindings = Boolean(options.bindGroups || options.bindings);
        webgpuRenderPass.setPipeline(this);
        webgpuRenderPass.setBindings(hasExplicitBindings ? options.bindGroups || options.bindings || {} : this._bindingsByGroup, {
          _bindGroupCacheKeys: hasExplicitBindings ? options._bindGroupCacheKeys : this._bindGroupCacheKeysByGroup
        });
        webgpuRenderPass.setVertexArray(options.vertexArray);
        return webgpuRenderPass.draw({
          vertexCount: options.vertexCount,
          indexCount: options.indexCount,
          instanceCount: options.instanceCount && options.instanceCount > 0 ? options.instanceCount : 1,
          firstVertex: options.firstVertex,
          firstIndex: options.firstIndex,
          firstInstance: options.firstInstance,
          baseVertex: options.baseVertex
        });
      }
      _getBindingsByGroupWebGPU() {
        return this._bindingsByGroup;
      }
      _getBindGroupCacheKeysWebGPU() {
        return this._bindGroupCacheKeysByGroup;
      }
      /**
       * Populate the complex WebGPU GPURenderPipelineDescriptor
       */
      _getRenderPipelineDescriptor() {
        const vertex = {
          module: this.props.vs.handle,
          entryPoint: this.props.vertexEntryPoint || "main",
          buffers: getVertexBufferLayout(this.shaderLayout, this.props.bufferLayout)
        };
        const targets = [];
        if (this.props.colorAttachmentFormats) {
          for (const format of this.props.colorAttachmentFormats) {
            targets.push(format ? { format: getWebGPUTextureFormat(format) } : null);
          }
        } else {
          targets.push({ format: getWebGPUTextureFormat(this.device.preferredColorFormat) });
        }
        const fragment = {
          module: this.props.fs.handle,
          entryPoint: this.props.fragmentEntryPoint || "main",
          targets
        };
        const layout = this.device.createPipelineLayout({
          shaderLayout: this.shaderLayout
        });
        const descriptor = {
          vertex,
          fragment,
          primitive: {
            topology: this.props.topology
          },
          layout: layout.handle
        };
        const depthFormat = this.props.depthStencilAttachmentFormat || this.device.preferredDepthFormat;
        if (this.props.depthStencilAttachmentFormat || this.props.parameters.depthWriteEnabled) {
          descriptor.depthStencil = {
            format: getWebGPUTextureFormat(depthFormat),
            depthWriteEnabled: false,
            depthCompare: "less-equal"
          };
        }
        applyParametersToRenderPipelineDescriptor(descriptor, this.props.parameters);
        return descriptor;
      }
    };
  }
});

// ../node_modules/@luma.gl/webgpu/dist/adapter/resources/webgpu-render-bundle.js
var WebGPURenderBundle, WebGPURenderBundleEncoder;
var init_webgpu_render_bundle = __esm({
  "../node_modules/@luma.gl/webgpu/dist/adapter/resources/webgpu-render-bundle.js"() {
    init_dist4();
    init_convert_texture_format();
    WebGPURenderBundle = class extends RenderBundle {
      device;
      handle;
      get [Symbol.toStringTag]() {
        return "WebGPURenderBundle";
      }
      /**
       * Wraps a finished native WebGPU render bundle.
       * @param device - Device that owns the native bundle.
       * @param props - Resource metadata and the finished native handle.
       */
      constructor(device, props) {
        super(device, props);
        this.device = device;
        this.handle = props.handle;
        this.handle.label = this.props.id;
      }
      /** Releases the luma.gl resource wrapper. */
      destroy() {
        this.destroyResource();
      }
    };
    WebGPURenderBundleEncoder = class extends RenderBundleEncoder {
      device;
      handle;
      /** Active pipeline */
      pipeline = null;
      /** Latest bindings applied to this encoder */
      bindings = {};
      bindingsPipeline = null;
      /** Vertex array used by subsequent draw commands. */
      vertexArray = null;
      recordingErrorScopeOpen = false;
      /**
       * Creates a native WebGPU render bundle encoder.
       * @param device - Device that records and owns the finished bundle.
       * @param props - Resource metadata and render-attachment compatibility requirements.
       */
      constructor(device, props = {}) {
        super(device, props);
        this.device = device;
        const descriptor = this.getRenderBundleEncoderDescriptor();
        this.device.pushErrorScope("validation");
        const suppliedHandle = this.props.handle;
        this.handle = suppliedHandle || this.device.handle.createRenderBundleEncoder(descriptor);
        this.device.popErrorScope((error) => {
          this.device.reportError(new Error(`${this} creation failed:
"${error.message}"`), this)();
          this.device.debug();
        });
        this.device.pushErrorScope("validation");
        this.recordingErrorScopeOpen = true;
        this.handle.label = this.props.id;
      }
      /** Releases the encoder without producing a render bundle. */
      destroy() {
        this.popRecordingErrorScope("destroy");
        this.destroyResource();
      }
      /**
       * Completes native recording and invalidates this encoder.
       * @returns An immutable reusable WebGPU render bundle.
       */
      finish() {
        const handle = this.handle.finish({ label: this.id });
        const renderBundle = new WebGPURenderBundle(this.device, {
          id: this.id,
          userData: this.userData,
          handle
        });
        this.popRecordingErrorScope("finish");
        this.destroy();
        return renderBundle;
      }
      /** Sets the render pipeline used by subsequent draw commands. */
      setPipeline(pipeline) {
        this.pipeline = pipeline;
        this.device.pushErrorScope("validation");
        this.handle.setPipeline(this.pipeline.handle);
        this.device.popErrorScope((error) => {
          this.device.reportError(new Error(`${this} setPipeline failed:
"${error.message}"`), this)();
          this.device.debug();
        });
      }
      /** Sets bindings used by subsequent draw commands. */
      setBindings(bindings, options) {
        if (!this.pipeline) {
          throw new Error("RenderPass.setPipeline() must be called before setBindings()");
        }
        this.bindings = bindings;
        this.bindingsPipeline = this.pipeline;
        const bindGroups = _getDefaultBindGroupFactory(this.device).getBindGroups(this.pipeline, bindings, options?._bindGroupCacheKeys);
        for (const [group, bindGroup] of Object.entries(bindGroups)) {
          if (bindGroup) {
            this.handle.setBindGroup(Number(group), bindGroup);
          }
        }
      }
      /** Selects the vertex array used by subsequent draw commands. */
      setVertexArray(vertexArray) {
        this.vertexArray = vertexArray;
      }
      /** Sets the index buffer used by subsequent indexed draw commands. */
      setIndexBuffer(buffer, indexFormat, offset = 0, size) {
        this.handle.setIndexBuffer(buffer.handle, indexFormat, offset, size);
      }
      /** Sets one vertex buffer used by subsequent draw commands. */
      setVertexBuffer(slot, buffer, offset = 0) {
        this.handle.setVertexBuffer(slot, buffer.handle, offset);
      }
      /** Records an indexed or non-indexed draw command. */
      draw(options) {
        if (!this.pipeline) {
          throw new Error("RenderPass.setPipeline() must be called before draw()");
        }
        if (this.pipeline.shaderLayout.bindings.length > 0 && this.bindingsPipeline !== this.pipeline) {
          throw new Error("RenderPass.setBindings() must be called after setPipeline() before draw()");
        }
        this.vertexArray?.bindBeforeRender(this);
        if (options.indexCount !== void 0) {
          this.handle.drawIndexed(options.indexCount, options.instanceCount, options.firstIndex, options.baseVertex, options.firstInstance);
        } else {
          this.handle.draw(options.vertexCount || 0, options.instanceCount || 1, options.firstVertex, options.firstInstance);
        }
        this.vertexArray?.unbindAfterRender(this);
        return true;
      }
      drawIndirect(indirectBuffer, indirectByteOffset = 0) {
        this.vertexArray?.bindBeforeRender(this);
        this.handle.drawIndirect(indirectBuffer.handle, indirectByteOffset);
        this.vertexArray?.unbindAfterRender(this);
      }
      drawIndexedIndirect(indirectBuffer, indirectByteOffset = 0) {
        this.vertexArray?.bindBeforeRender(this);
        this.handle.drawIndexedIndirect(indirectBuffer.handle, indirectByteOffset);
        this.vertexArray?.unbindAfterRender(this);
      }
      /**
       * Render bundle encoders cannot replay other render bundles.
       * @throws Always throws.
       */
      executeBundles(_bundles) {
        throw new Error("RenderBundleEncoder.executeBundles() is not supported");
      }
      /** Begins a labeled debug group in the recorded command stream. */
      pushDebugGroup(groupLabel) {
        this.handle.pushDebugGroup(groupLabel);
      }
      /** Ends the most recently begun debug group. */
      popDebugGroup() {
        this.handle.popDebugGroup();
      }
      /** Inserts a labeled debug marker into the recorded command stream. */
      insertDebugMarker(markerLabel) {
        this.handle.insertDebugMarker(markerLabel);
      }
      popRecordingErrorScope(operationName) {
        if (!this.recordingErrorScopeOpen) {
          return;
        }
        this.recordingErrorScopeOpen = false;
        this.device.popErrorScope((error) => {
          this.device.reportError(new Error(`${this} ${operationName} failed:
"${error.message}"`), this)();
          this.device.debug();
        });
      }
      getRenderBundleEncoderDescriptor() {
        const renderBundleEncoderProps = this.props;
        const descriptor = {
          label: this.props.id,
          colorFormats: renderBundleEncoderProps.colorAttachmentFormats.map((format) => format ? getWebGPUTextureFormat(format) : null),
          sampleCount: renderBundleEncoderProps.sampleCount
        };
        if (renderBundleEncoderProps.depthStencilAttachmentFormat) {
          descriptor.depthStencilFormat = getWebGPUTextureFormat(renderBundleEncoderProps.depthStencilAttachmentFormat);
        }
        if (this.props.depthReadOnly) {
          descriptor.depthReadOnly = true;
        }
        if (this.props.stencilReadOnly) {
          descriptor.stencilReadOnly = true;
        }
        return descriptor;
      }
    };
  }
});

// ../node_modules/@luma.gl/webgpu/dist/adapter/resources/webgpu-framebuffer.js
var WebGPUFramebuffer;
var init_webgpu_framebuffer = __esm({
  "../node_modules/@luma.gl/webgpu/dist/adapter/resources/webgpu-framebuffer.js"() {
    init_dist4();
    WebGPUFramebuffer = class extends Framebuffer {
      device;
      handle = null;
      colorAttachments = [];
      depthStencilAttachment = null;
      constructor(device, props) {
        super(device, props);
        this.device = device;
        this.autoCreateAttachmentTextures();
      }
      updateAttachments() {
      }
      /**
       * Internal-only hook for the cached CanvasContext/PresentationContext swapchain path.
       * Rebinds the long-lived default framebuffer wrapper to the current per-frame color view
       * and optional depth attachment without allocating a new luma.gl Framebuffer object.
       */
      _reinitialize(colorAttachment, depthStencilAttachment) {
        this.colorAttachments[0] = colorAttachment;
        this.depthStencilAttachment = depthStencilAttachment;
        this.width = colorAttachment.texture.width;
        this.height = colorAttachment.texture.height;
        this.props.width = this.width;
        this.props.height = this.height;
        this.props.colorAttachments = [colorAttachment.texture];
        this.props.depthStencilAttachment = depthStencilAttachment?.texture || null;
      }
    };
  }
});

// ../node_modules/@luma.gl/webgpu/dist/adapter/resources/webgpu-compute-pipeline.js
var EMPTY_BIND_GROUPS, WebGPUComputePipeline;
var init_webgpu_compute_pipeline = __esm({
  "../node_modules/@luma.gl/webgpu/dist/adapter/resources/webgpu-compute-pipeline.js"() {
    init_dist4();
    EMPTY_BIND_GROUPS = {};
    WebGPUComputePipeline = class extends ComputePipeline {
      device;
      handle;
      _bindingsByGroup;
      _bindGroupCacheKeysByGroup;
      constructor(device, props) {
        super(device, props);
        this.device = device;
        const webgpuShader = this.props.shader;
        const suppliedHandle = this.props.handle;
        if (!this.shaderLayout) {
          const inferredShaderLayout = this.device.getShaderLayout(webgpuShader.source, {
            scanVertexAttributes: false
          });
          assert2(inferredShaderLayout);
          this.shaderLayout = { bindings: inferredShaderLayout.bindings };
        }
        this.handle = suppliedHandle || this.device.handle.createComputePipeline({
          label: this.props.id,
          compute: {
            module: webgpuShader.handle,
            entryPoint: this.props.entryPoint,
            constants: this.props.constants
          },
          layout: "auto"
        });
        this._bindingsByGroup = EMPTY_BIND_GROUPS;
        this._bindGroupCacheKeysByGroup = {};
      }
      /**
       * @todo Use renderpass.setBindings() ?
       * @todo Do we want to expose BindGroups in the API and remove this?
       */
      setBindings(bindings) {
        const nextBindingsByGroup = normalizeBindingsByGroup(this.shaderLayout, bindings);
        for (const [groupKey, groupBindings] of Object.entries(nextBindingsByGroup)) {
          const group = Number(groupKey);
          for (const [name, binding] of Object.entries(groupBindings || {})) {
            const currentGroupBindings = this._bindingsByGroup[group] || {};
            if (currentGroupBindings[name] !== binding) {
              if (!this._bindingsByGroup[group] || this._bindingsByGroup[group] === currentGroupBindings) {
                this._bindingsByGroup[group] = { ...currentGroupBindings };
              }
              this._bindingsByGroup[group][name] = binding;
              this._bindGroupCacheKeysByGroup[group] = {};
            }
          }
        }
      }
      _getBindGroups(bindings, bindGroupCacheKeys) {
        const hasExplicitBindings = Boolean(bindings);
        return _getDefaultBindGroupFactory(this.device).getBindGroups(this, hasExplicitBindings ? bindings : this._bindingsByGroup, hasExplicitBindings ? bindGroupCacheKeys : this._bindGroupCacheKeysByGroup);
      }
      _getBindingsByGroupWebGPU() {
        return this._bindingsByGroup;
      }
      _getBindGroupCacheKeysWebGPU() {
        return this._bindGroupCacheKeysByGroup;
      }
    };
  }
});

// ../node_modules/@luma.gl/webgpu/dist/adapter/resources/webgpu-vertex-array.js
var WebGPUVertexArray;
var init_webgpu_vertex_array = __esm({
  "../node_modules/@luma.gl/webgpu/dist/adapter/resources/webgpu-vertex-array.js"() {
    init_dist4();
    init_dist();
    init_get_vertex_buffer_layout();
    WebGPUVertexArray = class extends VertexArray {
      get [Symbol.toStringTag]() {
        return "VertexArray";
      }
      device;
      /** Vertex Array is just a helper class under WebGPU */
      handle = null;
      /** Physical WebGPU vertex-buffer slots derived from the logical buffer layout. */
      resolvedBufferSlots;
      /** Logical vertex-array slot lookup keyed by buffer name. */
      logicalBufferSlots;
      /** Creates a WebGPU vertex array helper for draw-time buffer rebinding. */
      constructor(device, props) {
        super(device, props);
        this.device = device;
        const { resolvedSlots } = resolveVertexBufferLayouts(props.shaderLayout, props.bufferLayout);
        this.resolvedBufferSlots = resolvedSlots;
        this.logicalBufferSlots = getBufferSlots(props.shaderLayout, props.bufferLayout);
      }
      destroy() {
      }
      /**
       * Set an elements buffer, for indexed rendering.
       * Must be a Buffer bound to buffer with usage bit Buffer.INDEX set.
       */
      setIndexBuffer(buffer) {
        this.indexBuffer = buffer;
      }
      /** Sets the buffer stored in one logical vertex-array slot. */
      setBuffer(bufferSlot, buffer) {
        this.attributes[bufferSlot] = buffer;
      }
      getBufferSlot(bufferName) {
        return this.logicalBufferSlots[bufferName] ?? null;
      }
      getDrawValidationError() {
        const missingSlots = [];
        for (const resolvedSlot of this.resolvedBufferSlots) {
          const logicalBufferSlot = this.logicalBufferSlots[resolvedSlot.bufferName] ?? resolvedSlot.shaderSlot;
          const webgpuBuffer = this.attributes[logicalBufferSlot];
          if (!webgpuBuffer?.handle) {
            missingSlots.push(resolvedSlot.shaderSlot);
          }
        }
        return missingSlots.length ? `WebGPU vertex buffer slot${missingSlots.length === 1 ? "" : "s"} ${missingSlots.join(", ")} not set` : null;
      }
      /**
       * Binds index and vertex buffers for the current draw call.
       * Repeats logical buffers across multiple WebGPU slots when the resolved layout was expanded.
       */
      bindBeforeRender(renderPass, firstIndex, indexCount) {
        const webgpuRenderPass = renderPass;
        const webgpuIndexBuffer = this.indexBuffer;
        if (webgpuIndexBuffer?.handle) {
          log.info(3, "setting index buffer", webgpuIndexBuffer?.handle, webgpuIndexBuffer?.indexType)();
          webgpuRenderPass.handle.setIndexBuffer(
            webgpuIndexBuffer?.handle,
            // @ts-expect-error TODO - we must enforce type
            webgpuIndexBuffer?.indexType
          );
        }
        for (const resolvedSlot of this.resolvedBufferSlots) {
          const logicalBufferSlot = this.logicalBufferSlots[resolvedSlot.bufferName] ?? resolvedSlot.shaderSlot;
          const webgpuBuffer = this.attributes[logicalBufferSlot];
          if (webgpuBuffer?.handle) {
            log.info(3, `setting vertex buffer ${resolvedSlot.shaderSlot}`, webgpuBuffer?.handle, resolvedSlot.bindingOffset)();
            webgpuRenderPass.handle.setVertexBuffer(resolvedSlot.shaderSlot, webgpuBuffer?.handle, resolvedSlot.bindingOffset);
          }
        }
      }
      unbindAfterRender(renderPass) {
      }
      // DEPRECATED METHODS
      /**
       * @deprecated is this even an issue for WebGPU?
       * Attribute 0 can not be disable on most desktop OpenGL based browsers
       */
      static isConstantAttributeZeroSupported(device) {
        return getBrowser() === "Chrome";
      }
    };
  }
});

// ../node_modules/@luma.gl/webgpu/dist/adapter/webgpu-canvas-context.js
function isHighDynamicRangeCanvasConfiguration(configuration) {
  return configuration?.format === "rgba16float" && configuration.toneMapping?.mode === "extended";
}
var WebGPUCanvasContext;
var init_webgpu_canvas_context = __esm({
  "../node_modules/@luma.gl/webgpu/dist/adapter/webgpu-canvas-context.js"() {
    init_dist4();
    init_webgpu_framebuffer();
    init_cpu_hotspot_profiler();
    WebGPUCanvasContext = class extends CanvasContext {
      device;
      handle;
      colorFormat;
      colorSpace;
      toneMapping;
      colorAttachment = null;
      depthStencilAttachment = null;
      framebuffer = null;
      get [Symbol.toStringTag]() {
        return "WebGPUCanvasContext";
      }
      constructor(device, adapter, props) {
        super(props);
        const context = this.canvas.getContext("webgpu");
        if (!context) {
          throw new Error(`${this}: Failed to create WebGPU canvas context`);
        }
        this.device = device;
        this.handle = context;
        this._setAutoCreatedCanvasId(`${this.device.id}-canvas`);
        this._configureDevice();
        this._startObservers();
      }
      /** Destroy any textures produced while configured and remove the context configuration. */
      destroy() {
        if (this.framebuffer) {
          this.framebuffer.destroy();
          this.framebuffer = null;
        }
        if (this.colorAttachment) {
          this.colorAttachment.destroy();
          this.colorAttachment = null;
        }
        if (this.depthStencilAttachment) {
          this.depthStencilAttachment.destroy();
          this.depthStencilAttachment = null;
        }
        this.handle.unconfigure();
        super.destroy();
      }
      // IMPLEMENTATION OF ABSTRACT METHODS
      /** @see https://www.w3.org/TR/webgpu/#canvas-configuration */
      _configureDevice() {
        if (this.depthStencilAttachment) {
          this.depthStencilAttachment.destroy();
          this.depthStencilAttachment = null;
        }
        const requestedColorFormat = this.colorFormat || this.device.preferredColorFormat;
        const requestedConfiguration = {
          device: this.device.handle,
          format: requestedColorFormat,
          // Can be used to define e.g. -srgb views
          // viewFormats: [...]
          colorSpace: this.colorSpace || this.props.colorSpace,
          alphaMode: this.props.alphaMode,
          toneMapping: { mode: this.toneMapping || this.props.toneMapping },
          usage: requestedColorFormat === "rgba16float" ? Texture.RENDER_ATTACHMENT | Texture.COPY_SRC : Texture.RENDER_ATTACHMENT
        };
        this.handle.configure(requestedConfiguration);
        let configuredConfiguration = requestedConfiguration;
        let acceptedConfiguration = this.handle.getConfiguration();
        if (requestedConfiguration.toneMapping?.mode === "extended" && !isHighDynamicRangeCanvasConfiguration(acceptedConfiguration)) {
          const standardConfiguration = {
            device: this.device.handle,
            format: navigator.gpu.getPreferredCanvasFormat(),
            colorSpace: "srgb",
            alphaMode: this.props.alphaMode,
            toneMapping: { mode: "standard" },
            usage: Texture.RENDER_ATTACHMENT
          };
          this.handle.configure(standardConfiguration);
          configuredConfiguration = standardConfiguration;
          acceptedConfiguration = this.handle.getConfiguration();
        }
        this.colorFormat = acceptedConfiguration?.format || configuredConfiguration.format;
        this.colorSpace = acceptedConfiguration?.colorSpace || configuredConfiguration.colorSpace;
        this.toneMapping = acceptedConfiguration?.toneMapping?.mode || configuredConfiguration.toneMapping?.mode;
        this._createDepthStencilAttachment(this.device.preferredDepthFormat);
      }
      /** Update framebuffer with properly resized "swap chain" texture views */
      _getCurrentFramebuffer(options = {
        depthStencilFormat: "depth24plus"
      }) {
        const profiler = getCpuHotspotProfiler2(this.device);
        const startTime = getTimestamp2();
        if (profiler) {
          profiler.framebufferAcquireCount = (profiler.framebufferAcquireCount || 0) + 1;
          profiler.activeDefaultFramebufferAcquireDepth = (profiler.activeDefaultFramebufferAcquireDepth || 0) + 1;
        }
        try {
          const currentColorAttachment = this._getCurrentTexture();
          if (currentColorAttachment.width !== this.drawingBufferWidth || currentColorAttachment.height !== this.drawingBufferHeight) {
            const [oldWidth, oldHeight] = this.getDrawingBufferSize();
            this.drawingBufferWidth = currentColorAttachment.width;
            this.drawingBufferHeight = currentColorAttachment.height;
            log.log(1, `${this}: Resized to compensate for initial canvas size mismatch ${oldWidth}x${oldHeight} => ${this.drawingBufferWidth}x${this.drawingBufferHeight}px`)();
          }
          if (options?.depthStencilFormat) {
            this._createDepthStencilAttachment(options?.depthStencilFormat);
          }
          this.framebuffer ||= new WebGPUFramebuffer(this.device, {
            id: `${this.id}#framebuffer`,
            colorAttachments: [currentColorAttachment],
            depthStencilAttachment: null
          });
          this.framebuffer._reinitialize(currentColorAttachment.view, options?.depthStencilFormat ? this.depthStencilAttachment?.view || null : null);
          return this.framebuffer;
        } finally {
          const acquireTimeMs = getTimestamp2() - startTime;
          if (profiler) {
            profiler.activeDefaultFramebufferAcquireDepth = (profiler.activeDefaultFramebufferAcquireDepth || 1) - 1;
            profiler.framebufferAcquireTimeMs = (profiler.framebufferAcquireTimeMs || 0) + acquireTimeMs;
          }
        }
      }
      // PRIMARY METHODS
      /** Wrap the current canvas context texture in a luma.gl texture */
      _getCurrentTexture() {
        const profiler = getCpuHotspotProfiler2(this.device);
        const currentTextureStartTime = profiler ? getTimestamp2() : 0;
        const handle = this.handle.getCurrentTexture();
        if (profiler) {
          profiler.currentTextureAcquireCount = (profiler.currentTextureAcquireCount || 0) + 1;
          profiler.currentTextureAcquireTimeMs = (profiler.currentTextureAcquireTimeMs || 0) + (getTimestamp2() - currentTextureStartTime);
        }
        if (!this.colorAttachment) {
          this.colorAttachment = this.device.createTexture({
            id: `${this.id}#color-texture`,
            handle,
            format: this.colorFormat || this.device.preferredColorFormat,
            width: handle.width,
            height: handle.height
          });
          return this.colorAttachment;
        }
        this.colorAttachment._reinitialize(handle, {
          handle,
          format: this.colorFormat || this.device.preferredColorFormat,
          width: handle.width,
          height: handle.height
        });
        return this.colorAttachment;
      }
      /** We build render targets on demand (i.e. not when size changes but when about to render) */
      _createDepthStencilAttachment(depthStencilFormat) {
        const needsNewDepthStencilAttachment = !this.depthStencilAttachment || this.depthStencilAttachment.width !== this.drawingBufferWidth || this.depthStencilAttachment.height !== this.drawingBufferHeight || this.depthStencilAttachment.format !== depthStencilFormat;
        if (needsNewDepthStencilAttachment) {
          this.depthStencilAttachment?.destroy();
          this.depthStencilAttachment = this.device.createTexture({
            id: `${this.id}#depth-stencil-texture`,
            usage: Texture.RENDER_ATTACHMENT | Texture.SAMPLE,
            format: depthStencilFormat,
            width: this.drawingBufferWidth,
            height: this.drawingBufferHeight
          });
        }
        return this.depthStencilAttachment;
      }
    };
  }
});

// ../node_modules/@luma.gl/webgpu/dist/adapter/webgpu-presentation-context.js
var WebGPUPresentationContext;
var init_webgpu_presentation_context = __esm({
  "../node_modules/@luma.gl/webgpu/dist/adapter/webgpu-presentation-context.js"() {
    init_dist4();
    init_webgpu_framebuffer();
    init_cpu_hotspot_profiler();
    WebGPUPresentationContext = class extends PresentationContext {
      device;
      handle;
      colorAttachment = null;
      depthStencilAttachment = null;
      framebuffer = null;
      get colorFormat() {
        return this.props.colorFormat || this.device.preferredColorFormat;
      }
      get [Symbol.toStringTag]() {
        return "WebGPUPresentationContext";
      }
      constructor(device, props = {}) {
        super(props);
        const contextLabel = `${this[Symbol.toStringTag]}(${this.id})`;
        const context = this.canvas.getContext("webgpu");
        if (!context) {
          throw new Error(`${contextLabel}: Failed to create WebGPU presentation context`);
        }
        this.device = device;
        this.handle = context;
        this._setAutoCreatedCanvasId(`${this.device.id}-presentation-canvas`);
        this._configureDevice();
        this._startObservers();
      }
      destroy() {
        if (this.framebuffer) {
          this.framebuffer.destroy();
          this.framebuffer = null;
        }
        if (this.colorAttachment) {
          this.colorAttachment.destroy();
          this.colorAttachment = null;
        }
        if (this.depthStencilAttachment) {
          this.depthStencilAttachment.destroy();
          this.depthStencilAttachment = null;
        }
        this.handle.unconfigure();
        super.destroy();
      }
      present() {
        this.device.submit();
      }
      _configureDevice() {
        if (this.depthStencilAttachment) {
          this.depthStencilAttachment.destroy();
          this.depthStencilAttachment = null;
        }
        this.handle.configure({
          device: this.device.handle,
          format: this.colorFormat,
          colorSpace: this.props.colorSpace,
          alphaMode: this.props.alphaMode,
          toneMapping: { mode: this.props.toneMapping }
        });
        this._createDepthStencilAttachment(this.device.preferredDepthFormat);
      }
      _getCurrentFramebuffer(options = {
        depthStencilFormat: "depth24plus"
      }) {
        const profiler = getCpuHotspotProfiler2(this.device);
        const startTime = getTimestamp2();
        if (profiler) {
          profiler.framebufferAcquireCount = (profiler.framebufferAcquireCount || 0) + 1;
        }
        try {
          const currentColorAttachment = this._getCurrentTexture();
          if (currentColorAttachment.width !== this.drawingBufferWidth || currentColorAttachment.height !== this.drawingBufferHeight) {
            const [oldWidth, oldHeight] = this.getDrawingBufferSize();
            this.drawingBufferWidth = currentColorAttachment.width;
            this.drawingBufferHeight = currentColorAttachment.height;
            log.log(1, `${this[Symbol.toStringTag]}(${this.id}): Resized to compensate for initial canvas size mismatch ${oldWidth}x${oldHeight} => ${this.drawingBufferWidth}x${this.drawingBufferHeight}px`)();
          }
          if (options?.depthStencilFormat) {
            this._createDepthStencilAttachment(options.depthStencilFormat);
          }
          this.framebuffer ||= new WebGPUFramebuffer(this.device, {
            id: `${this.id}#framebuffer`,
            colorAttachments: [currentColorAttachment],
            depthStencilAttachment: null
          });
          this.framebuffer._reinitialize(currentColorAttachment.view, options?.depthStencilFormat ? this.depthStencilAttachment?.view || null : null);
          return this.framebuffer;
        } finally {
          const acquireTimeMs = getTimestamp2() - startTime;
          if (profiler) {
            profiler.framebufferAcquireTimeMs = (profiler.framebufferAcquireTimeMs || 0) + acquireTimeMs;
          }
        }
      }
      _getCurrentTexture() {
        const profiler = getCpuHotspotProfiler2(this.device);
        const currentTextureStartTime = profiler ? getTimestamp2() : 0;
        const handle = this.handle.getCurrentTexture();
        if (profiler) {
          profiler.currentTextureAcquireCount = (profiler.currentTextureAcquireCount || 0) + 1;
          profiler.currentTextureAcquireTimeMs = (profiler.currentTextureAcquireTimeMs || 0) + (getTimestamp2() - currentTextureStartTime);
        }
        if (!this.colorAttachment) {
          this.colorAttachment = this.device.createTexture({
            id: `${this.id}#color-texture`,
            handle,
            format: this.colorFormat,
            width: handle.width,
            height: handle.height
          });
          return this.colorAttachment;
        }
        this.colorAttachment._reinitialize(handle, {
          handle,
          format: this.colorFormat,
          width: handle.width,
          height: handle.height
        });
        return this.colorAttachment;
      }
      _createDepthStencilAttachment(depthStencilFormat) {
        const needsNewDepthStencilAttachment = !this.depthStencilAttachment || this.depthStencilAttachment.width !== this.drawingBufferWidth || this.depthStencilAttachment.height !== this.drawingBufferHeight || this.depthStencilAttachment.format !== depthStencilFormat;
        if (needsNewDepthStencilAttachment) {
          this.depthStencilAttachment?.destroy();
          this.depthStencilAttachment = this.device.createTexture({
            id: `${this.id}#depth-stencil-texture`,
            usage: Texture.RENDER_ATTACHMENT | Texture.SAMPLE,
            format: depthStencilFormat,
            width: this.drawingBufferWidth,
            height: this.drawingBufferHeight
          });
        }
        return this.depthStencilAttachment;
      }
    };
  }
});

// ../node_modules/@luma.gl/webgpu/dist/adapter/resources/webgpu-command-buffer.js
var WebGPUCommandBuffer;
var init_webgpu_command_buffer = __esm({
  "../node_modules/@luma.gl/webgpu/dist/adapter/resources/webgpu-command-buffer.js"() {
    init_dist4();
    WebGPUCommandBuffer = class extends CommandBuffer {
      device;
      handle;
      transientUploadBuffers;
      constructor(commandEncoder, props) {
        super(commandEncoder.device, props);
        this.device = commandEncoder.device;
        this.transientUploadBuffers = commandEncoder.takeTransientUploadBuffers();
        const suppliedHandle = this.props.handle;
        this.handle = suppliedHandle || commandEncoder.handle.finish({
          label: props?.id || "unnamed-command-buffer"
        });
      }
      destroy() {
        for (const uploadBuffer of this.transientUploadBuffers) {
          uploadBuffer.destroy();
        }
        this.transientUploadBuffers = [];
        this.destroyResource();
      }
    };
  }
});

// ../node_modules/@luma.gl/webgpu/dist/adapter/resources/webgpu-render-pass.js
function convertColor(color) {
  return { r: color[0], g: color[1], b: color[2], a: color[3] };
}
var WebGPURenderPass;
var init_webgpu_render_pass = __esm({
  "../node_modules/@luma.gl/webgpu/dist/adapter/resources/webgpu-render-pass.js"() {
    init_dist4();
    init_cpu_hotspot_profiler();
    WebGPURenderPass = class extends RenderPass {
      device;
      handle;
      framebuffer;
      /** Active pipeline */
      pipeline = null;
      /** Latest bindings applied to this pass */
      bindings = {};
      bindingsPipeline = null;
      /** Vertex array used by subsequent draw commands. */
      vertexArray = null;
      constructor(device, props = {}, commandEncoder = device.commandEncoder.handle) {
        super(device, props);
        this.device = device;
        const { props: renderPassProps } = this;
        this.framebuffer = renderPassProps.framebuffer || device.getCanvasContext().getCurrentFramebuffer();
        const profiler = getCpuHotspotProfiler2(this.device);
        if (profiler) {
          const counterName = renderPassProps.framebuffer ? "explicitFramebufferRenderPassCount" : "defaultFramebufferRenderPassCount";
          profiler[counterName] = (profiler[counterName] || 0) + 1;
        }
        const startTime = profiler ? getTimestamp2() : 0;
        try {
          const descriptorAssemblyStartTime = profiler ? getTimestamp2() : 0;
          const renderPassDescriptor = this.getRenderPassDescriptor(this.framebuffer);
          if (renderPassProps.occlusionQuerySet) {
            renderPassDescriptor.occlusionQuerySet = renderPassProps.occlusionQuerySet.handle;
          }
          if (renderPassProps.timestampQuerySet) {
            const webgpuTSQuerySet = renderPassProps.timestampQuerySet;
            webgpuTSQuerySet?._invalidateResults();
            renderPassDescriptor.timestampWrites = webgpuTSQuerySet ? {
              querySet: webgpuTSQuerySet.handle,
              beginningOfPassWriteIndex: renderPassProps.beginTimestampIndex,
              endOfPassWriteIndex: renderPassProps.endTimestampIndex
            } : void 0;
          }
          if (profiler) {
            profiler.renderPassDescriptorAssemblyCount = (profiler.renderPassDescriptorAssemblyCount || 0) + 1;
            profiler.renderPassDescriptorAssemblyTimeMs = (profiler.renderPassDescriptorAssemblyTimeMs || 0) + (getTimestamp2() - descriptorAssemblyStartTime);
          }
          this.device.pushErrorScope("validation");
          const beginRenderPassStartTime = profiler ? getTimestamp2() : 0;
          const suppliedHandle = this.props.handle;
          this.handle = suppliedHandle || commandEncoder.beginRenderPass(renderPassDescriptor);
          if (profiler) {
            profiler.renderPassBeginCount = (profiler.renderPassBeginCount || 0) + 1;
            profiler.renderPassBeginTimeMs = (profiler.renderPassBeginTimeMs || 0) + (getTimestamp2() - beginRenderPassStartTime);
          }
          this.device.popErrorScope((error) => {
            this.device.reportError(new Error(`${this} creation failed:
"${error.message}"`), this)();
            this.device.debug();
          });
          this.handle.label = this.props.id;
          log.groupCollapsed(3, `new WebGPURenderPass(${this.id})`)();
          log.probe(3, JSON.stringify(renderPassDescriptor, null, 2))();
          log.groupEnd(3)();
        } finally {
          if (profiler) {
            profiler.renderPassSetupCount = (profiler.renderPassSetupCount || 0) + 1;
            profiler.renderPassSetupTimeMs = (profiler.renderPassSetupTimeMs || 0) + (getTimestamp2() - startTime);
          }
        }
      }
      destroy() {
        this.destroyResource();
      }
      end() {
        if (this.destroyed) {
          return;
        }
        this.handle.end();
        this.destroy();
      }
      setPipeline(pipeline) {
        this.pipeline = pipeline;
        this.device.pushErrorScope("validation");
        this.handle.setPipeline(this.pipeline.handle);
        this.device.popErrorScope((error) => {
          this.device.reportError(new Error(`${this} setPipeline failed:
"${error.message}"`), this)();
          this.device.debug();
        });
      }
      /** Sets an array of bindings (uniform buffers, samplers, textures, ...) */
      setBindings(bindings, options) {
        if (!this.pipeline) {
          throw new Error("RenderPass.setPipeline() must be called before setBindings()");
        }
        this.bindings = bindings;
        this.bindingsPipeline = this.pipeline;
        const bindGroups = _getDefaultBindGroupFactory(this.device).getBindGroups(this.pipeline, bindings, options?._bindGroupCacheKeys);
        for (const [group, bindGroup] of Object.entries(bindGroups)) {
          if (bindGroup) {
            this.handle.setBindGroup(Number(group), bindGroup);
          }
        }
      }
      /** Selects the vertex array used by subsequent draw commands. */
      setVertexArray(vertexArray) {
        this.vertexArray = vertexArray;
      }
      setIndexBuffer(buffer, indexFormat, offset = 0, size) {
        this.handle.setIndexBuffer(buffer.handle, indexFormat, offset, size);
      }
      setVertexBuffer(slot, buffer, offset = 0) {
        this.handle.setVertexBuffer(slot, buffer.handle, offset);
      }
      draw(options) {
        if (!this.pipeline) {
          throw new Error("RenderPass.setPipeline() must be called before draw()");
        }
        if (this.pipeline.shaderLayout.bindings.length > 0 && this.bindingsPipeline !== this.pipeline) {
          throw new Error("RenderPass.setBindings() must be called after setPipeline() before draw()");
        }
        this.vertexArray?.bindBeforeRender(this);
        if (options.indexCount !== void 0) {
          this.handle.drawIndexed(options.indexCount, options.instanceCount, options.firstIndex, options.baseVertex, options.firstInstance);
        } else {
          this.handle.draw(options.vertexCount || 0, options.instanceCount || 1, options.firstVertex, options.firstInstance);
        }
        this.vertexArray?.unbindAfterRender(this);
        return true;
      }
      drawIndirect(indirectBuffer, indirectByteOffset = 0) {
        this.vertexArray?.bindBeforeRender(this);
        this.handle.drawIndirect(indirectBuffer.handle, indirectByteOffset);
        this.vertexArray?.unbindAfterRender(this);
      }
      drawIndexedIndirect(indirectBuffer, indirectByteOffset = 0) {
        this.vertexArray?.bindBeforeRender(this);
        this.handle.drawIndexedIndirect(indirectBuffer.handle, indirectByteOffset);
        this.vertexArray?.unbindAfterRender(this);
      }
      setParameters(parameters) {
        const { blendConstant, stencilReference, scissorRect, viewport } = parameters;
        if (blendConstant) {
          this.handle.setBlendConstant(blendConstant);
        }
        if (stencilReference) {
          this.handle.setStencilReference(stencilReference);
        }
        if (scissorRect) {
          this.handle.setScissorRect(scissorRect[0], scissorRect[1], scissorRect[2], scissorRect[3]);
        }
        if (viewport) {
          this.handle.setViewport(viewport[0], viewport[1], viewport[2], viewport[3], viewport[4] ?? 0, viewport[5] ?? 1);
        }
      }
      pushDebugGroup(groupLabel) {
        this.handle.pushDebugGroup(groupLabel);
      }
      popDebugGroup() {
        this.handle.popDebugGroup();
      }
      insertDebugMarker(markerLabel) {
        this.handle.insertDebugMarker(markerLabel);
      }
      beginOcclusionQuery(queryIndex) {
        this.handle.beginOcclusionQuery(queryIndex);
      }
      endOcclusionQuery() {
        this.handle.endOcclusionQuery();
      }
      /** Replays compatible native WebGPU render bundles in this pass. */
      executeBundles(bundles) {
        this.device.pushErrorScope("validation");
        this.handle.executeBundles(Array.from(bundles, (renderBundle) => renderBundle.handle));
        this.device.popErrorScope((error) => {
          this.device.reportError(new Error(`${this} executeBundles failed:
"${error.message}"`), this)();
          this.device.debug();
        });
        this.pipeline = null;
        this.bindings = {};
      }
      // INTERNAL
      /**
       * Partial render pass descriptor. Used by WebGPURenderPass.
       * @returns attachments fields of a renderpass descriptor.
       */
      getRenderPassDescriptor(framebuffer) {
        const renderPassDescriptor = {
          colorAttachments: []
        };
        renderPassDescriptor.colorAttachments = framebuffer.colorAttachments.map((colorAttachment, index) => ({
          // clear values
          loadOp: this.props.clearColor !== false ? "clear" : "load",
          clearValue: convertColor(this.props.clearColors?.[index] || this.props.clearColor || RenderPass.defaultClearColor),
          storeOp: this.props.discard ? "discard" : "store",
          resolveTarget: this.props.resolveTargets?.[index] ? this.props.resolveTargets[index].handle : void 0,
          // ...colorAttachment,
          view: colorAttachment.handle
        }));
        if (framebuffer.depthStencilAttachment) {
          renderPassDescriptor.depthStencilAttachment = {
            view: framebuffer.depthStencilAttachment.handle
          };
          const { depthStencilAttachment } = renderPassDescriptor;
          if (this.props.depthReadOnly) {
            depthStencilAttachment.depthReadOnly = true;
          } else if (this.props.clearDepth !== false) {
            depthStencilAttachment.depthClearValue = this.props.clearDepth;
          }
          if (this.props.stencilReadOnly) {
            depthStencilAttachment.stencilReadOnly = true;
          }
          const hasDepthAspect = true;
          if (hasDepthAspect && !this.props.depthReadOnly) {
            depthStencilAttachment.depthLoadOp = this.props.clearDepth !== false ? "clear" : "load";
            depthStencilAttachment.depthStoreOp = "store";
          }
          const hasStencilAspect = false;
          if (hasStencilAspect && !this.props.stencilReadOnly) {
            depthStencilAttachment.stencilLoadOp = this.props.clearStencil !== false ? "clear" : "load";
            depthStencilAttachment.stencilStoreOp = "store";
          }
        }
        return renderPassDescriptor;
      }
    };
  }
});

// ../node_modules/@luma.gl/webgpu/dist/adapter/resources/webgpu-compute-pass.js
var WebGPUComputePass;
var init_webgpu_compute_pass = __esm({
  "../node_modules/@luma.gl/webgpu/dist/adapter/resources/webgpu-compute-pass.js"() {
    init_dist4();
    WebGPUComputePass = class extends ComputePass {
      device;
      handle;
      _webgpuPipeline = null;
      constructor(device, props = {}, commandEncoder = device.commandEncoder.handle) {
        super(device, props);
        this.device = device;
        const { props: computePassProps } = this;
        let timestampWrites;
        if (computePassProps.timestampQuerySet) {
          const webgpuQuerySet = computePassProps.timestampQuerySet;
          if (webgpuQuerySet) {
            webgpuQuerySet._invalidateResults();
            timestampWrites = {
              querySet: webgpuQuerySet.handle,
              beginningOfPassWriteIndex: computePassProps.beginTimestampIndex,
              endOfPassWriteIndex: computePassProps.endTimestampIndex
            };
          }
        }
        const suppliedHandle = this.props.handle;
        this.handle = suppliedHandle || commandEncoder.beginComputePass({
          label: this.props.id,
          timestampWrites
        });
      }
      /** @note no WebGPU destroy method, just gc */
      destroy() {
        this.destroyResource();
      }
      end() {
        if (this.destroyed) {
          return;
        }
        this.handle.end();
        this.destroy();
      }
      setPipeline(pipeline) {
        const wgpuPipeline = pipeline;
        this.handle.setPipeline(wgpuPipeline.handle);
        this._webgpuPipeline = wgpuPipeline;
        const bindGroups = _getDefaultBindGroupFactory(this.device).getBindGroups(this._webgpuPipeline, this._webgpuPipeline._getBindingsByGroupWebGPU(), this._webgpuPipeline._getBindGroupCacheKeysWebGPU());
        for (const [group, bindGroup] of Object.entries(bindGroups)) {
          if (bindGroup) {
            this.handle.setBindGroup(Number(group), bindGroup);
          }
        }
      }
      /**
       * Sets an array of bindings (uniform buffers, samplers, textures, ...)
       * TODO - still some API confusion - does this method go here or on the pipeline?
       */
      setBindings(bindings) {
        const bindGroups = this._webgpuPipeline && _getDefaultBindGroupFactory(this.device).getBindGroups(this._webgpuPipeline, bindings) || {};
        for (const [group, bindGroup] of Object.entries(bindGroups)) {
          if (bindGroup) {
            this.handle.setBindGroup(Number(group), bindGroup);
          }
        }
      }
      /**
       * Dispatch work to be performed with the current ComputePipeline.
       * @param x X dimension of the grid of work groups to dispatch.
       * @param y Y dimension of the grid of work groups to dispatch.
       * @param z Z dimension of the grid of work groups to dispatch.
       */
      dispatch(x, y, z) {
        this.handle.dispatchWorkgroups(x, y, z);
      }
      /**
       * Dispatch work to be performed with the current ComputePipeline.
       *
       * Buffer must be a tightly packed block of three 32-bit unsigned integer values (12 bytes total), given in the same order as the arguments for dispatch()
       * @param indirectBuffer
       * @param indirectOffset offset in buffer to the beginning of the dispatch data.
       */
      dispatchIndirect(indirectBuffer, indirectByteOffset = 0) {
        const webgpuBuffer = indirectBuffer;
        this.handle.dispatchWorkgroupsIndirect(webgpuBuffer.handle, indirectByteOffset);
      }
      pushDebugGroup(groupLabel) {
        this.handle.pushDebugGroup(groupLabel);
      }
      popDebugGroup() {
        this.handle.popDebugGroup();
      }
      insertDebugMarker(markerLabel) {
        this.handle.insertDebugMarker(markerLabel);
      }
    };
  }
});

// ../node_modules/@luma.gl/webgpu/dist/adapter/resources/webgpu-command-encoder.js
var WebGPUCommandEncoder;
var init_webgpu_command_encoder = __esm({
  "../node_modules/@luma.gl/webgpu/dist/adapter/resources/webgpu-command-encoder.js"() {
    init_dist4();
    init_webgpu_command_buffer();
    init_webgpu_render_pass();
    init_webgpu_compute_pass();
    WebGPUCommandEncoder = class extends CommandEncoder {
      device;
      handle;
      _transientUploadBuffers = [];
      constructor(device, props = {}) {
        super(device, props);
        this.device = device;
        const suppliedHandle = props.handle;
        this.handle = suppliedHandle || this.device.handle.createCommandEncoder({
          label: this.props.id
          // TODO was this removed in standard?
          // measureExecutionTime: this.props.measureExecutionTime
        });
        this.handle.label = this.props.id;
      }
      destroy() {
        for (const uploadBuffer of this._transientUploadBuffers) {
          uploadBuffer.destroy();
        }
        this._transientUploadBuffers = [];
        this.destroyResource();
      }
      finish() {
        this.device.pushErrorScope("validation");
        const commandBuffer = new WebGPUCommandBuffer(this, {
          id: this.id,
          userData: this.userData
        });
        this.device.popErrorScope((error) => {
          const message = `${this} command encoding: ${error.message}. Maybe add depthWriteEnabled to your Model?`;
          this.device.reportError(new Error(message), this)();
          this.device.debug();
        });
        this.destroy();
        return commandBuffer;
      }
      /** Retains staging uploads until the finished command buffer has been submitted. */
      trackTransientUploadBuffer(buffer) {
        this._transientUploadBuffers.push(buffer);
      }
      /** Transfers staging-upload ownership to the finished command buffer. */
      takeTransientUploadBuffers() {
        const transientUploadBuffers = this._transientUploadBuffers;
        this._transientUploadBuffers = [];
        return transientUploadBuffers;
      }
      /**
       * Allows a render pass to begin against a canvas context
       * @todo need to support a "Framebuffer" equivalent (aka preconfigured RenderPassDescriptors?).
       */
      beginRenderPass(props = {}) {
        return new WebGPURenderPass(this.device, this._applyTimeProfilingToPassProps(props), this.handle);
      }
      beginComputePass(props = {}) {
        return new WebGPUComputePass(this.device, this._applyTimeProfilingToPassProps(props), this.handle);
      }
      // beginRenderPass(GPURenderPassDescriptor descriptor): GPURenderPassEncoder;
      // beginComputePass(optional GPUComputePassDescriptor descriptor = {}): GPUComputePassEncoder;
      copyBufferToBuffer(options) {
        const webgpuSourceBuffer = options.sourceBuffer;
        const webgpuDestinationBuffer = options.destinationBuffer;
        this.handle.copyBufferToBuffer(webgpuSourceBuffer.handle, options.sourceOffset ?? 0, webgpuDestinationBuffer.handle, options.destinationOffset ?? 0, options.size ?? 0);
      }
      copyBufferToTexture(options) {
        const webgpuSourceBuffer = options.sourceBuffer;
        const webgpuDestinationTexture = options.destinationTexture;
        const copyOrigin = options.origin ?? [0, 0, 0];
        const copySize = options.size;
        this.handle.copyBufferToTexture({
          buffer: webgpuSourceBuffer.handle,
          offset: options.byteOffset ?? 0,
          bytesPerRow: options.bytesPerRow,
          rowsPerImage: options.rowsPerImage
        }, {
          texture: webgpuDestinationTexture.handle,
          mipLevel: options.mipLevel ?? 0,
          origin: {
            x: copyOrigin[0] ?? 0,
            y: copyOrigin[1] ?? 0,
            z: copyOrigin[2] ?? 0
          },
          aspect: options.aspect
        }, {
          width: copySize[0],
          height: copySize[1],
          depthOrArrayLayers: copySize[2]
        });
      }
      copyTextureToBuffer(options) {
        const { sourceTexture, destinationBuffer, origin = [0, 0, 0], byteOffset = 0, width, height, depthOrArrayLayers, mipLevel, aspect } = options;
        const webgpuSourceTexture = sourceTexture;
        webgpuSourceTexture.copyToBuffer(this.handle, {
          x: origin[0] ?? 0,
          y: origin[1] ?? 0,
          z: origin[2] ?? 0,
          width,
          height,
          depthOrArrayLayers,
          mipLevel,
          aspect,
          byteOffset,
          bytesPerRow: options.bytesPerRow,
          rowsPerImage: options.rowsPerImage
        }, destinationBuffer);
      }
      copyTextureToTexture(options) {
        const webgpuSourceTexture = options.sourceTexture;
        const webgpuDestinationTexture = options.destinationTexture;
        const sourceRegion = webgpuSourceTexture._normalizeTextureReadOptions({
          x: options.origin?.[0] ?? 0,
          y: options.origin?.[1] ?? 0,
          z: options.origin?.[2] ?? 0,
          width: options.width,
          height: options.height,
          depthOrArrayLayers: options.depthOrArrayLayers,
          mipLevel: options.mipLevel ?? 0,
          aspect: options.aspect ?? "all"
        });
        this.handle.copyTextureToTexture({
          texture: webgpuSourceTexture.handle,
          mipLevel: sourceRegion.mipLevel,
          origin: {
            x: sourceRegion.x,
            y: sourceRegion.y,
            z: sourceRegion.z
          },
          aspect: sourceRegion.aspect
        }, {
          texture: webgpuDestinationTexture.handle,
          mipLevel: options.destinationMipLevel ?? 0,
          origin: {
            x: options.destinationOrigin?.[0] ?? 0,
            y: options.destinationOrigin?.[1] ?? 0,
            z: options.destinationOrigin?.[2] ?? 0
          },
          aspect: options.destinationAspect ?? sourceRegion.aspect
        }, {
          width: sourceRegion.width,
          height: sourceRegion.height,
          depthOrArrayLayers: sourceRegion.depthOrArrayLayers
        });
      }
      pushDebugGroup(groupLabel) {
        this.handle.pushDebugGroup(groupLabel);
      }
      popDebugGroup() {
        this.handle.popDebugGroup();
      }
      insertDebugMarker(markerLabel) {
        this.handle.insertDebugMarker(markerLabel);
      }
      resolveQuerySet(querySet, destination, options) {
        const webgpuQuerySet = querySet;
        const webgpuBuffer = destination;
        this.handle.resolveQuerySet(webgpuQuerySet.handle, options?.firstQuery || 0, options?.queryCount || querySet.props.count - (options?.firstQuery || 0), webgpuBuffer.handle, options?.destinationOffset || 0);
      }
      writeTimestamp(querySet, queryIndex) {
        querySet._invalidateResults();
        const writeTimestamp = this.handle.writeTimestamp;
        if (writeTimestamp) {
          writeTimestamp.call(this.handle, querySet.handle, queryIndex);
          return;
        }
        const computePass = this.handle.beginComputePass({
          timestampWrites: {
            querySet: querySet.handle,
            beginningOfPassWriteIndex: queryIndex
          }
        });
        computePass.end();
      }
    };
  }
});

// ../node_modules/@luma.gl/webgpu/dist/adapter/resources/webgpu-query-set.js
var WebGPUQuerySet;
var init_webgpu_query_set = __esm({
  "../node_modules/@luma.gl/webgpu/dist/adapter/resources/webgpu-query-set.js"() {
    init_dist4();
    init_cpu_hotspot_profiler();
    WebGPUQuerySet = class extends QuerySet {
      device;
      handle;
      _resolveBuffer = null;
      _readBuffer = null;
      _cachedResults = null;
      _readResultsPromise = null;
      _resultsPendingResolution = false;
      constructor(device, props) {
        super(device, props);
        this.device = device;
        const suppliedHandle = this.props.handle;
        this.handle = suppliedHandle || this.device.handle.createQuerySet({
          type: this.props.type,
          count: this.props.count
        });
        this.handle.label = this.props.id;
      }
      destroy() {
        if (!this.destroyed) {
          this.handle?.destroy();
          this.destroyResource();
          this.handle = null;
        }
      }
      isResultAvailable(queryIndex) {
        if (!this._cachedResults) {
          return false;
        }
        return queryIndex === void 0 ? true : queryIndex >= 0 && queryIndex < this._cachedResults.length;
      }
      async readResults(options) {
        const firstQuery = options?.firstQuery || 0;
        const queryCount = options?.queryCount || this.props.count - firstQuery;
        if (firstQuery < 0 || queryCount < 0 || firstQuery + queryCount > this.props.count) {
          throw new Error("Query read range is out of bounds");
        }
        let needsFreshResults = true;
        while (needsFreshResults) {
          if (!this._readResultsPromise) {
            this._readResultsPromise = this._readAllResults();
          }
          const readResultsPromise = this._readResultsPromise;
          const results = await readResultsPromise;
          needsFreshResults = this._resultsPendingResolution;
          if (!needsFreshResults) {
            return results.slice(firstQuery, firstQuery + queryCount);
          }
        }
        throw new Error("Query read unexpectedly failed to resolve");
      }
      async readTimestampDuration(beginIndex, endIndex) {
        if (this.props.type !== "timestamp") {
          throw new Error("Timestamp durations require a timestamp QuerySet");
        }
        if (beginIndex < 0 || endIndex <= beginIndex || endIndex >= this.props.count) {
          throw new Error("Timestamp duration range is out of bounds");
        }
        const results = await this.readResults({
          firstQuery: beginIndex,
          queryCount: endIndex - beginIndex + 1
        });
        return Number(results[results.length - 1] - results[0]) / 1e6;
      }
      /** Marks any cached query results as stale after new writes have been encoded. */
      _invalidateResults() {
        this._cachedResults = null;
        this._resultsPendingResolution = true;
      }
      async _readAllResults() {
        this._ensureBuffers();
        try {
          if (this._resultsPendingResolution) {
            const commandEncoder = this.device.createCommandEncoder({
              id: `${this.id}-read-results`
            });
            commandEncoder.resolveQuerySet(this, this._resolveBuffer);
            commandEncoder.copyBufferToBuffer({
              sourceBuffer: this._resolveBuffer,
              destinationBuffer: this._readBuffer,
              size: this._resolveBuffer.byteLength
            });
            const commandBuffer = commandEncoder.finish();
            const previousSubmitReason = getCpuHotspotSubmitReason(this.device) || void 0;
            setCpuHotspotSubmitReason(this.device, "query-readback");
            try {
              this.device.submit(commandBuffer);
            } finally {
              setCpuHotspotSubmitReason(this.device, previousSubmitReason);
            }
          }
          const data = await this._readBuffer.readAsync(0, this._readBuffer.byteLength);
          const resultView = new BigUint64Array(data.buffer, data.byteOffset, this.props.count);
          this._cachedResults = Array.from(resultView, (value) => value);
          this._resultsPendingResolution = false;
          return this._cachedResults;
        } finally {
          this._readResultsPromise = null;
        }
      }
      _ensureBuffers() {
        if (this._resolveBuffer && this._readBuffer) {
          return;
        }
        const byteLength = this.props.count * 8;
        this._resolveBuffer = this.device.createBuffer({
          id: `${this.id}-resolve-buffer`,
          usage: Buffer2.QUERY_RESOLVE | Buffer2.COPY_SRC,
          byteLength
        });
        this.attachResource(this._resolveBuffer);
        this._readBuffer = this.device.createBuffer({
          id: `${this.id}-read-buffer`,
          usage: Buffer2.COPY_DST | Buffer2.MAP_READ,
          byteLength
        });
        this.attachResource(this._readBuffer);
      }
      _encodeResolveToReadBuffer(commandEncoder, options) {
        if (!this._resultsPendingResolution) {
          return false;
        }
        if (this._readResultsPromise) {
          return false;
        }
        this._ensureBuffers();
        const firstQuery = options?.firstQuery || 0;
        const queryCount = options?.queryCount || this.props.count - firstQuery;
        const byteLength = queryCount * BigUint64Array.BYTES_PER_ELEMENT;
        const byteOffset = firstQuery * BigUint64Array.BYTES_PER_ELEMENT;
        commandEncoder.resolveQuerySet(this, this._resolveBuffer, {
          firstQuery,
          queryCount,
          destinationOffset: byteOffset
        });
        commandEncoder.copyBufferToBuffer({
          sourceBuffer: this._resolveBuffer,
          sourceOffset: byteOffset,
          destinationBuffer: this._readBuffer,
          destinationOffset: byteOffset,
          size: byteLength
        });
        this._resultsPendingResolution = false;
        return true;
      }
    };
  }
});

// ../node_modules/@luma.gl/webgpu/dist/adapter/resources/webgpu-pipeline-layout.js
function getWebGPUBindingVisibility(binding) {
  if (binding.visibility !== void 0) {
    return binding.visibility;
  }
  return binding.type === "storage" && !isStorageTextureBindingLayout(binding) ? VISIBILITY_WRITABLE_STORAGE : VISIBILITY_ALL;
}
var SHADER_STAGE_VERTEX, SHADER_STAGE_FRAGMENT, SHADER_STAGE_COMPUTE, VISIBILITY_ALL, VISIBILITY_WRITABLE_STORAGE, WebGPUPipelineLayout, isStorageTextureBindingLayout;
var init_webgpu_pipeline_layout = __esm({
  "../node_modules/@luma.gl/webgpu/dist/adapter/resources/webgpu-pipeline-layout.js"() {
    init_dist4();
    SHADER_STAGE_VERTEX = 1;
    SHADER_STAGE_FRAGMENT = 2;
    SHADER_STAGE_COMPUTE = 4;
    VISIBILITY_ALL = SHADER_STAGE_VERTEX | SHADER_STAGE_FRAGMENT | SHADER_STAGE_COMPUTE;
    VISIBILITY_WRITABLE_STORAGE = SHADER_STAGE_FRAGMENT | SHADER_STAGE_COMPUTE;
    WebGPUPipelineLayout = class extends PipelineLayout {
      device;
      handle;
      constructor(device, props) {
        super(device, props);
        this.device = device;
        const bindGroupEntriesByGroup = this.mapShaderLayoutToBindGroupEntriesByGroup();
        this.handle = this.device.handle.createPipelineLayout({
          label: props?.id ?? "unnamed-pipeline-layout",
          bindGroupLayouts: bindGroupEntriesByGroup.map((entries, group) => this.device.handle.createBindGroupLayout({
            label: `bind-group-layout-${group}`,
            entries
          }))
        });
      }
      destroy() {
        this.handle = null;
      }
      mapShaderLayoutToBindGroupEntriesByGroup() {
        const maxGroup = this.props.shaderLayout.bindings.reduce((highestGroup, binding) => Math.max(highestGroup, binding.group), -1);
        const bindGroupEntriesByGroup = Array.from({ length: maxGroup + 1 }, () => []);
        for (const binding of this.props.shaderLayout.bindings) {
          const bindingTypeInfo = {};
          switch (binding.type) {
            case "uniform": {
              bindingTypeInfo.buffer = {
                type: "uniform",
                hasDynamicOffset: binding.hasDynamicOffset,
                minBindingSize: binding.minBindingSize
              };
              break;
            }
            case "read-only-storage": {
              bindingTypeInfo.buffer = {
                type: "read-only-storage",
                hasDynamicOffset: binding.hasDynamicOffset,
                minBindingSize: binding.minBindingSize
              };
              break;
            }
            case "sampler": {
              bindingTypeInfo.sampler = {
                type: binding.samplerType
              };
              break;
            }
            case "storage": {
              if (isStorageTextureBindingLayout(binding)) {
                bindingTypeInfo.storageTexture = {
                  // TODO (kaapp): Not all formats in the binding layout are supported
                  // by WebGPU, but at least it will provide a clear error for now.
                  format: binding.format,
                  access: binding.access,
                  viewDimension: binding.viewDimension
                };
              } else {
                bindingTypeInfo.buffer = {
                  type: "storage",
                  hasDynamicOffset: binding.hasDynamicOffset,
                  minBindingSize: binding.minBindingSize
                };
              }
              break;
            }
            case "texture": {
              bindingTypeInfo.texture = {
                multisampled: binding.multisampled,
                sampleType: binding.sampleType,
                viewDimension: binding.viewDimension
              };
              break;
            }
            case "external-texture": {
              bindingTypeInfo.externalTexture = {};
              break;
            }
            default: {
              log.warn("unhandled binding type when creating pipeline descriptor")();
            }
          }
          bindGroupEntriesByGroup[binding.group].push({
            binding: binding.location,
            visibility: getWebGPUBindingVisibility(binding),
            ...bindingTypeInfo
          });
        }
        return bindGroupEntriesByGroup;
      }
    };
    isStorageTextureBindingLayout = (maybe) => {
      return maybe.format !== void 0;
    };
  }
});

// ../node_modules/@luma.gl/webgpu/dist/adapter/resources/webgpu-fence.js
var WebGPUFence;
var init_webgpu_fence = __esm({
  "../node_modules/@luma.gl/webgpu/dist/adapter/resources/webgpu-fence.js"() {
    init_dist4();
    WebGPUFence = class extends Fence {
      device;
      handle = null;
      signaled;
      _signaled = false;
      constructor(device, props = {}) {
        super(device, {});
        this.device = device;
        this.signaled = device.handle.queue.onSubmittedWorkDone().then(() => {
          this._signaled = true;
        }).catch((error) => {
          if (this.device.shouldIgnoreDroppedInstanceError(error)) {
            return;
          }
          throw error;
        });
      }
      isSignaled() {
        return this._signaled;
      }
      destroy() {
      }
    };
  }
});

// ../node_modules/@luma.gl/webgpu/dist/adapter/helpers/webgpu-texture-capabilities.js
function getWebGPUTextureFormatCapabilities(format, features, featureLevel) {
  const encodedCapabilities = textureFormatDecoder.getWebGPUCapabilities(format);
  let capabilities = encodedCapabilities & CAPABILITY_MASK;
  if (features.has("texture-formats-tier1")) {
    capabilities |= encodedCapabilities >> TIER_1_SHIFT & CAPABILITY_MASK;
  }
  if (featureLevel !== "compatibility" || features.has("core-features-and-limits")) {
    capabilities |= encodedCapabilities >> CORE_SHIFT & CAPABILITY_MASK;
  }
  const staticCapabilities = textureFormatDecoder.getCapabilities(format);
  const requiredFeature = typeof staticCapabilities.create === "string" && !staticCapabilities.create.endsWith("-webgl") ? staticCapabilities.create : null;
  if (requiredFeature && !features.has(requiredFeature)) {
    capabilities = 0;
  }
  if (format === "bgra8unorm" && features.has("bgra8unorm-storage")) {
    capabilities |= STORE;
  }
  if (format === "rg11b10ufloat" && features.has("rg11b10ufloat-renderable")) {
    capabilities |= RENDER | BLEND;
  }
  if (format === "r32float" || format === "rg32float" || format === "rgba32float") {
    if (features.has("float32-filterable")) {
      capabilities |= FILTER;
    }
    if (features.has("float32-blendable")) {
      capabilities |= BLEND;
    }
  }
  const create = Boolean(capabilities & CREATE);
  return {
    format,
    create,
    render: create && Boolean(capabilities & RENDER),
    filter: create && Boolean(capabilities & FILTER),
    blend: create && Boolean(capabilities & BLEND),
    store: create && Boolean(capabilities & STORE)
  };
}
var CREATE, RENDER, FILTER, BLEND, STORE, CAPABILITY_MASK, TIER_1_SHIFT, CORE_SHIFT;
var init_webgpu_texture_capabilities = __esm({
  "../node_modules/@luma.gl/webgpu/dist/adapter/helpers/webgpu-texture-capabilities.js"() {
    init_dist4();
    CREATE = 1;
    RENDER = 2;
    FILTER = 4;
    BLEND = 8;
    STORE = 16;
    CAPABILITY_MASK = CREATE | RENDER | FILTER | BLEND | STORE;
    TIER_1_SHIFT = 5;
    CORE_SHIFT = 10;
  }
});

// ../node_modules/@luma.gl/shadertools/dist/lib/shader-assembly/wgsl-binding-scan.js
function maskWGSLComments(source) {
  const maskedCharacters = source.split("");
  let index = 0;
  let blockCommentDepth = 0;
  let inLineComment = false;
  let inString = false;
  let isEscaped = false;
  while (index < source.length) {
    const character = source[index];
    const nextCharacter = source[index + 1];
    if (inString) {
      if (isEscaped) {
        isEscaped = false;
      } else if (character === "\\") {
        isEscaped = true;
      } else if (character === '"') {
        inString = false;
      }
      index++;
      continue;
    }
    if (inLineComment) {
      if (character === "\n" || character === "\r") {
        inLineComment = false;
      } else {
        maskedCharacters[index] = " ";
      }
      index++;
      continue;
    }
    if (blockCommentDepth > 0) {
      if (character === "/" && nextCharacter === "*") {
        maskedCharacters[index] = " ";
        maskedCharacters[index + 1] = " ";
        blockCommentDepth++;
        index += 2;
        continue;
      }
      if (character === "*" && nextCharacter === "/") {
        maskedCharacters[index] = " ";
        maskedCharacters[index + 1] = " ";
        blockCommentDepth--;
        index += 2;
        continue;
      }
      if (character !== "\n" && character !== "\r") {
        maskedCharacters[index] = " ";
      }
      index++;
      continue;
    }
    if (character === '"') {
      inString = true;
      index++;
      continue;
    }
    if (character === "/" && nextCharacter === "/") {
      maskedCharacters[index] = " ";
      maskedCharacters[index + 1] = " ";
      inLineComment = true;
      index += 2;
      continue;
    }
    if (character === "/" && nextCharacter === "*") {
      maskedCharacters[index] = " ";
      maskedCharacters[index + 1] = " ";
      blockCommentDepth = 1;
      index += 2;
      continue;
    }
    index++;
  }
  return maskedCharacters.join("");
}
var WGSL_BINDABLE_VARIABLE_PATTERN, WGSL_BINDING_DECLARATION_SEPARATOR_PATTERN, MODULE_WGSL_BINDING_DECLARATION_REGEXES, WGSL_BINDING_DECLARATION_REGEXES, WGSL_EXPLICIT_BINDING_DECLARATION_REGEXES, WGSL_AUTO_BINDING_DECLARATION_REGEXES;
var init_wgsl_binding_scan = __esm({
  "../node_modules/@luma.gl/shadertools/dist/lib/shader-assembly/wgsl-binding-scan.js"() {
    WGSL_BINDABLE_VARIABLE_PATTERN = "(?:var<\\s*(uniform|storage(?:\\s*,\\s*[A-Za-z_][A-Za-z0-9_]*)?)\\s*>|var)\\s+([A-Za-z_][A-Za-z0-9_]*)";
    WGSL_BINDING_DECLARATION_SEPARATOR_PATTERN = "\\s*";
    MODULE_WGSL_BINDING_DECLARATION_REGEXES = [
      new RegExp(`@binding\\(\\s*(auto|\\d+)\\s*\\)${WGSL_BINDING_DECLARATION_SEPARATOR_PATTERN}@group\\(\\s*(\\d+)\\s*\\)${WGSL_BINDING_DECLARATION_SEPARATOR_PATTERN}${WGSL_BINDABLE_VARIABLE_PATTERN}`, "g"),
      new RegExp(`@group\\(\\s*(\\d+)\\s*\\)${WGSL_BINDING_DECLARATION_SEPARATOR_PATTERN}@binding\\(\\s*(auto|\\d+)\\s*\\)${WGSL_BINDING_DECLARATION_SEPARATOR_PATTERN}${WGSL_BINDABLE_VARIABLE_PATTERN}`, "g")
    ];
    WGSL_BINDING_DECLARATION_REGEXES = [
      new RegExp(`@binding\\(\\s*(auto|\\d+)\\s*\\)${WGSL_BINDING_DECLARATION_SEPARATOR_PATTERN}@group\\(\\s*(\\d+)\\s*\\)${WGSL_BINDING_DECLARATION_SEPARATOR_PATTERN}${WGSL_BINDABLE_VARIABLE_PATTERN}`, "g"),
      new RegExp(`@group\\(\\s*(\\d+)\\s*\\)${WGSL_BINDING_DECLARATION_SEPARATOR_PATTERN}@binding\\(\\s*(auto|\\d+)\\s*\\)${WGSL_BINDING_DECLARATION_SEPARATOR_PATTERN}${WGSL_BINDABLE_VARIABLE_PATTERN}`, "g")
    ];
    WGSL_EXPLICIT_BINDING_DECLARATION_REGEXES = [
      new RegExp(`@binding\\(\\s*(\\d+)\\s*\\)${WGSL_BINDING_DECLARATION_SEPARATOR_PATTERN}@group\\(\\s*(\\d+)\\s*\\)${WGSL_BINDING_DECLARATION_SEPARATOR_PATTERN}${WGSL_BINDABLE_VARIABLE_PATTERN}`, "g"),
      new RegExp(`@group\\(\\s*(\\d+)\\s*\\)${WGSL_BINDING_DECLARATION_SEPARATOR_PATTERN}@binding\\(\\s*(\\d+)\\s*\\)${WGSL_BINDING_DECLARATION_SEPARATOR_PATTERN}${WGSL_BINDABLE_VARIABLE_PATTERN}`, "g")
    ];
    WGSL_AUTO_BINDING_DECLARATION_REGEXES = [
      new RegExp(`@binding\\(\\s*(auto)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*${WGSL_BINDABLE_VARIABLE_PATTERN}`, "g"),
      new RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(auto)\\s*\\)\\s*${WGSL_BINDABLE_VARIABLE_PATTERN}`, "g"),
      new RegExp(`@binding\\(\\s*(auto)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)(?:[\\s\\n\\r]*@[A-Za-z_][^\\n\\r]*)*[\\s\\n\\r]*${WGSL_BINDABLE_VARIABLE_PATTERN}`, "g"),
      new RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(auto)\\s*\\)(?:[\\s\\n\\r]*@[A-Za-z_][^\\n\\r]*)*[\\s\\n\\r]*${WGSL_BINDABLE_VARIABLE_PATTERN}`, "g")
    ];
  }
});

// ../node_modules/@luma.gl/shadertools/dist/lib/shader-assembly/wgsl-interface-scan.js
function scanWGSLInterface(source, options = {}) {
  const tokens = tokenizeWGSL(source);
  const braceDepths = getBraceDepths(tokens);
  if (!braceDepths) {
    return null;
  }
  const aliases = scanWGSLAliases(tokens, braceDepths);
  if (!aliases) {
    return null;
  }
  const bindings = scanWGSLBindings(tokens, braceDepths, aliases);
  if (!bindings) {
    return null;
  }
  if (options.scanVertexAttributes === false) {
    return { attributes: [], bindings };
  }
  const structures = scanWGSLStructures(tokens, braceDepths);
  if (!structures) {
    return null;
  }
  const attributes = scanWGSLVertexAttributes(tokens, braceDepths, aliases, structures, options.vertexEntryPoint);
  return attributes ? { attributes, bindings } : null;
}
function tokenizeWGSL(source) {
  const maskedSource = maskWGSLComments(source);
  const tokenPattern = /[A-Za-z_][A-Za-z0-9_]*|(?:0[xX][0-9A-Fa-f]+|\d+)|[@(){}<>\[\]:,;=]/g;
  const tokens = [];
  let match = tokenPattern.exec(maskedSource);
  while (match) {
    tokens.push({ value: match[0], index: match.index });
    match = tokenPattern.exec(maskedSource);
  }
  return tokens;
}
function getBraceDepths(tokens) {
  const depths = [];
  let depth = 0;
  for (const token of tokens) {
    if (token.value === "}" && depth === 0) {
      return null;
    }
    depths.push(depth);
    if (token.value === "{") {
      depth++;
    } else if (token.value === "}") {
      depth--;
    }
  }
  return depth === 0 ? depths : null;
}
function scanWGSLAliases(tokens, braceDepths) {
  const aliases = /* @__PURE__ */ new Map();
  for (let tokenIndex = 0; tokenIndex < tokens.length; tokenIndex++) {
    if (braceDepths[tokenIndex] !== 0 || tokens[tokenIndex].value !== "alias") {
      continue;
    }
    const name = tokens[tokenIndex + 1]?.value;
    if (!isWGSLIdentifier(name) || tokens[tokenIndex + 2]?.value !== "=" || aliases.has(name)) {
      return null;
    }
    const semicolonIndex = findTopLevelToken(tokens, braceDepths, tokenIndex + 3, ";");
    if (semicolonIndex < 0 || semicolonIndex === tokenIndex + 3) {
      return null;
    }
    aliases.set(name, formatWGSLTokens(tokens.slice(tokenIndex + 3, semicolonIndex)));
    tokenIndex = semicolonIndex;
  }
  return aliases;
}
function scanWGSLStructures(tokens, braceDepths) {
  const structures = /* @__PURE__ */ new Map();
  for (let tokenIndex = 0; tokenIndex < tokens.length; tokenIndex++) {
    if (braceDepths[tokenIndex] !== 0 || tokens[tokenIndex].value !== "struct") {
      continue;
    }
    const name = tokens[tokenIndex + 1]?.value;
    const openBraceIndex = tokenIndex + 2;
    if (!isWGSLIdentifier(name) || structures.has(name) || tokens[openBraceIndex]?.value !== "{") {
      return null;
    }
    const closeBraceIndex = findMatchingToken(tokens, openBraceIndex, "{", "}");
    if (closeBraceIndex < 0) {
      return null;
    }
    structures.set(name, tokens.slice(openBraceIndex + 1, closeBraceIndex));
    tokenIndex = closeBraceIndex;
  }
  return structures;
}
function scanWGSLBindings(tokens, braceDepths, aliases) {
  const bindings = [];
  const bindingLocations = /* @__PURE__ */ new Set();
  const bindingNames = /* @__PURE__ */ new Set();
  for (let tokenIndex = 0; tokenIndex < tokens.length; tokenIndex++) {
    if (braceDepths[tokenIndex] !== 0 || tokens[tokenIndex].value !== "var") {
      continue;
    }
    const statementStart = findTopLevelStatementStart(tokens, braceDepths, tokenIndex);
    const attributes = tokens.slice(statementStart, tokenIndex);
    const group = getNumericWGSLAttribute(attributes, "group");
    const location = getNumericWGSLAttribute(attributes, "binding");
    if (group === null || location === null || group === void 0 !== (location === void 0)) {
      return null;
    }
    if (group === void 0 || location === void 0) {
      continue;
    }
    let cursor = tokenIndex + 1;
    let addressSpace = [];
    if (tokens[cursor]?.value === "<") {
      const closeAngleIndex = findMatchingToken(tokens, cursor, "<", ">");
      if (closeAngleIndex < 0) {
        return null;
      }
      const addressParts = splitTopLevelTokens(tokens.slice(cursor + 1, closeAngleIndex), ",");
      if (!addressParts) {
        return null;
      }
      addressSpace = addressParts.map(formatWGSLTokens);
      cursor = closeAngleIndex + 1;
    }
    const name = tokens[cursor]?.value;
    if (!isWGSLIdentifier(name) || tokens[cursor + 1]?.value !== ":") {
      return null;
    }
    const semicolonIndex = findTopLevelToken(tokens, braceDepths, cursor + 2, ";");
    if (semicolonIndex < 0 || semicolonIndex === cursor + 2) {
      return null;
    }
    const resourceType = resolveWGSLTypeAliases(formatWGSLTokens(tokens.slice(cursor + 2, semicolonIndex)), aliases);
    if (!resourceType) {
      return null;
    }
    const binding = getWGSLBindingDeclaration({
      name,
      group,
      location,
      addressSpace,
      resourceType
    });
    const bindingKey = `${group}:${location}`;
    if (!binding || bindingLocations.has(bindingKey) || bindingNames.has(name)) {
      return null;
    }
    bindings.push(binding);
    bindingLocations.add(bindingKey);
    bindingNames.add(name);
    tokenIndex = semicolonIndex;
  }
  normalizeWGSLSamplerBindings(bindings);
  return bindings.sort((left, right) => left.group - right.group || left.location - right.location || left.name.localeCompare(right.name));
}
function getWGSLBindingDeclaration(options) {
  const { name, group, location, addressSpace, resourceType } = options;
  const base = { name, group, location };
  if (addressSpace[0] === "uniform" && addressSpace.length === 1) {
    return { ...base, type: "uniform" };
  }
  if (addressSpace[0] === "storage" && addressSpace.length <= 2) {
    const access = addressSpace[1] || "read";
    if (access === "read") {
      return { ...base, type: "read-only-storage" };
    }
    return access === "read_write" ? { ...base, type: "storage" } : null;
  }
  if (addressSpace.length > 0) {
    return null;
  }
  if (resourceType === "sampler" || resourceType === "sampler_comparison") {
    return {
      ...base,
      type: "sampler",
      ...resourceType === "sampler_comparison" ? { samplerType: "comparison" } : {}
    };
  }
  if (resourceType === "texture_external") {
    return { ...base, type: "external-texture" };
  }
  return getWGSLStorageTextureBinding(base, resourceType) || getWGSLTextureBinding(base, resourceType);
}
function getWGSLStorageTextureBinding(base, resourceType) {
  const match = /^texture_storage_(1d|2d|2d_array|3d)<([A-Za-z0-9_]+),(read|write|read_write)>$/.exec(resourceType);
  if (!match) {
    return null;
  }
  const access = {
    read: "read-only",
    write: "write-only",
    read_write: "read-write"
  }[match[3]];
  return {
    ...base,
    type: "storage",
    format: match[2],
    access,
    viewDimension: getWGSLTextureViewDimension(match[1])
  };
}
function getWGSLTextureBinding(base, resourceType) {
  const sampledTexture = /^texture_(multisampled_)?(1d|2d|2d_array|cube|cube_array|3d)<(f32|i32|u32)>$/.exec(resourceType);
  if (sampledTexture) {
    if (sampledTexture[1] && sampledTexture[2] !== "2d") {
      return null;
    }
    const sampleType = { f32: "float", i32: "sint", u32: "uint" }[sampledTexture[3]];
    return {
      ...base,
      type: "texture",
      viewDimension: getWGSLTextureViewDimension(sampledTexture[2]),
      sampleType,
      multisampled: Boolean(sampledTexture[1])
    };
  }
  const depthTexture = /^texture_depth_(multisampled_)?(2d|2d_array|cube|cube_array)$/.exec(resourceType);
  if (!depthTexture || depthTexture[1] && depthTexture[2] !== "2d") {
    return null;
  }
  return {
    ...base,
    type: "texture",
    viewDimension: getWGSLTextureViewDimension(depthTexture[2]),
    sampleType: "depth",
    multisampled: Boolean(depthTexture[1])
  };
}
function normalizeWGSLSamplerBindings(bindings) {
  for (const binding of bindings) {
    if (binding.type !== "sampler" || binding.samplerType || !binding.name.endsWith("Sampler")) {
      continue;
    }
    const textureName = binding.name.slice(0, -"Sampler".length);
    const pairedTexture = bindings.find((candidate) => candidate.type === "texture" && candidate.name === textureName && candidate.group === binding.group);
    if (pairedTexture?.sampleType === "depth") {
      binding.samplerType = "non-filtering";
    }
  }
}
function scanWGSLVertexAttributes(tokens, braceDepths, aliases, structures, vertexEntryPoint) {
  const functions = scanWGSLFunctions(tokens, braceDepths);
  if (!functions) {
    return null;
  }
  const vertexFunctions = functions.filter((shaderFunction) => shaderFunction.vertex);
  const selectedFunction = vertexEntryPoint ? vertexFunctions.find((shaderFunction) => shaderFunction.name === vertexEntryPoint) : vertexFunctions.length === 1 ? vertexFunctions[0] : void 0;
  if (!selectedFunction) {
    return vertexFunctions.length === 0 && !vertexEntryPoint ? [] : null;
  }
  const parameterDeclarations = splitTopLevelTokens(selectedFunction.parameters, ",");
  if (!parameterDeclarations) {
    return null;
  }
  const attributes = [];
  const attributeLocations = /* @__PURE__ */ new Set();
  const attributeNames = /* @__PURE__ */ new Set();
  const visitedStructures = /* @__PURE__ */ new Set();
  for (const declaration of parameterDeclarations) {
    if (declaration.length > 0 && !scanWGSLVertexInputDeclaration({
      declaration,
      aliases,
      structures,
      attributes,
      attributeLocations,
      attributeNames,
      visitedStructures
    })) {
      return null;
    }
  }
  return attributes.sort((left, right) => left.location - right.location || left.name.localeCompare(right.name));
}
function scanWGSLFunctions(tokens, braceDepths) {
  const functions = [];
  const functionNames = /* @__PURE__ */ new Set();
  for (let tokenIndex = 0; tokenIndex < tokens.length; tokenIndex++) {
    if (braceDepths[tokenIndex] !== 0 || tokens[tokenIndex].value !== "fn") {
      continue;
    }
    const name = tokens[tokenIndex + 1]?.value;
    const openParenthesisIndex = tokenIndex + 2;
    if (!isWGSLIdentifier(name) || functionNames.has(name) || tokens[openParenthesisIndex]?.value !== "(") {
      return null;
    }
    const closeParenthesisIndex = findMatchingToken(tokens, openParenthesisIndex, "(", ")");
    if (closeParenthesisIndex < 0) {
      return null;
    }
    const statementStart = findTopLevelStatementStart(tokens, braceDepths, tokenIndex);
    functions.push({
      name,
      vertex: hasWGSLAttribute(tokens.slice(statementStart, tokenIndex), "vertex"),
      parameters: tokens.slice(openParenthesisIndex + 1, closeParenthesisIndex)
    });
    functionNames.add(name);
    tokenIndex = closeParenthesisIndex;
  }
  return functions;
}
function scanWGSLVertexInputDeclaration(options) {
  const { declaration, aliases, structures, attributes, attributeLocations, attributeNames, visitedStructures } = options;
  const colonIndex = findTopLevelTokenInSlice(declaration, ":");
  if (colonIndex < 1 || colonIndex === declaration.length - 1) {
    return false;
  }
  const name = findLastWGSLIdentifier(declaration.slice(0, colonIndex));
  const location = getNumericWGSLAttribute(declaration.slice(0, colonIndex), "location");
  const builtin = hasWGSLAttribute(declaration.slice(0, colonIndex), "builtin");
  const resolvedType = resolveWGSLTypeAliases(formatWGSLTokens(declaration.slice(colonIndex + 1)), aliases);
  if (!name || location === null || !resolvedType || location !== void 0 && builtin) {
    return false;
  }
  if (location !== void 0) {
    const attributeType = getWGSLAttributeShaderType(resolvedType);
    if (!attributeType || attributeLocations.has(location) || attributeNames.has(name)) {
      return false;
    }
    attributes.push({ name, location, type: attributeType });
    attributeLocations.add(location);
    attributeNames.add(name);
    return true;
  }
  if (builtin) {
    return true;
  }
  const structureMembers = structures.get(resolvedType);
  if (!structureMembers || visitedStructures.has(resolvedType)) {
    return false;
  }
  const memberDeclarations = splitTopLevelTokens(structureMembers, ",");
  if (!memberDeclarations) {
    return false;
  }
  visitedStructures.add(resolvedType);
  for (const memberDeclaration of memberDeclarations) {
    if (memberDeclaration.length > 0 && !scanWGSLVertexInputDeclaration({ ...options, declaration: memberDeclaration })) {
      return false;
    }
  }
  visitedStructures.delete(resolvedType);
  return true;
}
function resolveWGSLTypeAliases(type, aliases, resolvingAliases = /* @__PURE__ */ new Set()) {
  const tokens = tokenizeWGSL(type);
  let resolvedType = "";
  for (const token of tokens) {
    const alias = aliases.get(token.value);
    if (!alias) {
      resolvedType += normalizeWGSLBuiltinTypeAlias(token.value);
      continue;
    }
    if (resolvingAliases.has(token.value)) {
      return null;
    }
    const nextResolvingAliases = new Set(resolvingAliases);
    nextResolvingAliases.add(token.value);
    const resolvedAlias = resolveWGSLTypeAliases(alias, aliases, nextResolvingAliases);
    if (!resolvedAlias) {
      return null;
    }
    resolvedType += resolvedAlias;
  }
  return resolvedType;
}
function normalizeWGSLBuiltinTypeAlias(type) {
  const aliasMatch = /^(vec[234]|mat[234]x[234])([fiuh])$/.exec(type);
  if (!aliasMatch) {
    return type;
  }
  const primitiveType = { f: "f32", i: "i32", u: "u32", h: "f16" }[aliasMatch[2]];
  return `${aliasMatch[1]}<${primitiveType}>`;
}
function getWGSLAttributeShaderType(type) {
  return /^(?:i32|u32|f32|f16|vec[234]<(?:i32|u32|f32|f16)>)$/.test(type) ? type : null;
}
function getNumericWGSLAttribute(tokens, name) {
  let value;
  for (let tokenIndex = 0; tokenIndex < tokens.length; tokenIndex++) {
    if (tokens[tokenIndex].value !== "@" || tokens[tokenIndex + 1]?.value !== name) {
      continue;
    }
    if (value !== void 0 || tokens[tokenIndex + 2]?.value !== "(" || !/^\d+$/.test(tokens[tokenIndex + 3]?.value || "") || tokens[tokenIndex + 4]?.value !== ")") {
      return null;
    }
    value = Number(tokens[tokenIndex + 3].value);
  }
  return value;
}
function hasWGSLAttribute(tokens, name) {
  return tokens.some((token, tokenIndex) => token.value === "@" && tokens[tokenIndex + 1]?.value === name);
}
function getWGSLTextureViewDimension(dimension) {
  return dimension.replace("_", "-");
}
function findMatchingToken(tokens, openTokenIndex, openValue, closeValue) {
  let depth = 0;
  for (let tokenIndex = openTokenIndex; tokenIndex < tokens.length; tokenIndex++) {
    if (tokens[tokenIndex].value === openValue) {
      depth++;
    } else if (tokens[tokenIndex].value === closeValue && --depth === 0) {
      return tokenIndex;
    }
  }
  return -1;
}
function splitTopLevelTokens(tokens, delimiter) {
  const parts = [];
  let partStart = 0;
  const delimiterDepths = { "(": 0, "<": 0, "[": 0, "{": 0 };
  const openingValues = Object.keys(delimiterDepths);
  const closingToOpening = { ")": "(", ">": "<", "]": "[", "}": "{" };
  for (let tokenIndex = 0; tokenIndex < tokens.length; tokenIndex++) {
    const value = tokens[tokenIndex].value;
    if (value === delimiter && openingValues.every((opening) => delimiterDepths[opening] === 0)) {
      parts.push(tokens.slice(partStart, tokenIndex));
      partStart = tokenIndex + 1;
      continue;
    }
    if (value in delimiterDepths) {
      delimiterDepths[value]++;
    } else if (value in closingToOpening) {
      const opening = closingToOpening[value];
      delimiterDepths[opening]--;
      if (delimiterDepths[opening] < 0) {
        return null;
      }
    }
  }
  if (!openingValues.every((opening) => delimiterDepths[opening] === 0)) {
    return null;
  }
  parts.push(tokens.slice(partStart));
  return parts;
}
function findTopLevelTokenInSlice(tokens, value) {
  const parts = splitTopLevelTokens(tokens, value);
  return parts && parts.length === 2 ? parts[0].length : -1;
}
function findTopLevelToken(tokens, braceDepths, startIndex, value) {
  for (let tokenIndex = startIndex; tokenIndex < tokens.length; tokenIndex++) {
    if (braceDepths[tokenIndex] === 0 && tokens[tokenIndex].value === value) {
      return tokenIndex;
    }
  }
  return -1;
}
function findTopLevelStatementStart(tokens, braceDepths, beforeIndex) {
  for (let tokenIndex = beforeIndex - 1; tokenIndex >= 0; tokenIndex--) {
    if (tokens[tokenIndex].value === ";" && braceDepths[tokenIndex] === 0 || tokens[tokenIndex].value === "}" && braceDepths[tokenIndex] === 1) {
      return tokenIndex + 1;
    }
  }
  return 0;
}
function findLastWGSLIdentifier(tokens) {
  for (let tokenIndex = tokens.length - 1; tokenIndex >= 0; tokenIndex--) {
    if (isWGSLIdentifier(tokens[tokenIndex].value)) {
      return tokens[tokenIndex].value;
    }
  }
  return null;
}
function formatWGSLTokens(tokens) {
  return tokens.map((token) => token.value).join("");
}
function isWGSLIdentifier(value) {
  return Boolean(value && /^[A-Za-z_][A-Za-z0-9_]*$/.test(value));
}
var init_wgsl_interface_scan = __esm({
  "../node_modules/@luma.gl/shadertools/dist/lib/shader-assembly/wgsl-interface-scan.js"() {
    init_wgsl_binding_scan();
  }
});

// ../node_modules/@luma.gl/shadertools/dist/wgsl.js
var init_wgsl = __esm({
  "../node_modules/@luma.gl/shadertools/dist/wgsl.js"() {
    init_wgsl_interface_scan();
  }
});

// ../node_modules/@luma.gl/webgpu/dist/wgsl/get-shader-layout-wgsl.js
function getShaderLayoutFromWGSL(source, options = {}) {
  return scanWGSLInterface(source, options);
}
var init_get_shader_layout_wgsl = __esm({
  "../node_modules/@luma.gl/webgpu/dist/wgsl/get-shader-layout-wgsl.js"() {
    init_wgsl();
  }
});

// ../node_modules/@luma.gl/webgpu/dist/adapter/helpers/generate-mipmaps-webgpu.js
function generateMipmapsWebGPU(device, texture) {
  if (texture.mipLevels <= 1) {
    return;
  }
  if (texture.dimension === "3d") {
    generateMipmaps3D(device, texture);
    return;
  }
  if (RENDER_DIMENSIONS.includes(texture.dimension)) {
    generateMipmapsRender(device, texture);
    return;
  }
  throw new Error(`Cannot generate mipmaps for texture dimension "${texture.dimension}" with WebGPU.`);
}
function generateMipmapsRender(device, texture) {
  validateFormatCapabilities(device, texture, ["render", "filter"], "render");
  const colorAttachmentFormat = getColorAttachmentFormat(texture.format, "render", texture.dimension);
  const viewDimension = texture.dimension;
  const shaderSource = getRenderMipmapWGSL(viewDimension);
  const sampler = device.createSampler({ minFilter: "linear", magFilter: "linear" });
  const uniformsBuffer = device.createBuffer({
    byteLength: 16,
    usage: Buffer2.UNIFORM | Buffer2.COPY_DST
  });
  const uniformValues = new Uint32Array(1);
  const sourceTextureLayout = {
    type: "texture",
    name: "sourceTexture",
    group: 0,
    location: 1,
    viewDimension,
    sampleType: "float"
  };
  const uniformsLayout = {
    type: "uniform",
    name: "uniforms",
    group: 0,
    location: 2
  };
  const renderShaderLayout = {
    attributes: [],
    bindings: [RENDER_SOURCE_SAMPLER_LAYOUT, sourceTextureLayout, uniformsLayout]
  };
  const vertexShader = device.createShader({
    id: "mipmap-generation-render-vs",
    source: shaderSource,
    language: "wgsl",
    stage: "vertex"
  });
  const fragmentShader = device.createShader({
    id: "mipmap-generation-render-fs",
    source: shaderSource,
    language: "wgsl",
    stage: "fragment"
  });
  const renderPipeline = device.createRenderPipeline({
    id: `mipmap-generation-render:${texture.dimension}:${texture.format}`,
    vs: vertexShader,
    fs: fragmentShader,
    shaderLayout: renderShaderLayout,
    colorAttachmentFormats: [colorAttachmentFormat],
    topology: "triangle-list"
  });
  let sourceWidth = texture.width;
  let sourceHeight = texture.height;
  const layerCount = texture.dimension === "2d" ? 1 : texture.depth;
  function renderMipmapLayer(sourceView, baseMipLevel, baseArrayLayer, destinationWidth, destinationHeight) {
    uniformValues[0] = baseArrayLayer;
    uniformsBuffer.write(uniformValues);
    const destinationView = texture.createView({
      dimension: "2d",
      baseMipLevel,
      mipLevelCount: 1,
      baseArrayLayer,
      arrayLayerCount: 1
    });
    const framebuffer = device.createFramebuffer({
      colorAttachments: [destinationView]
    });
    const renderPass = device.beginRenderPass({
      id: `mipmap-generation:${texture.format}:${baseMipLevel}:${baseArrayLayer}`,
      framebuffer
    });
    try {
      renderPass.setPipeline(renderPipeline);
      renderPass.setBindings({
        sourceSampler: sampler,
        sourceTexture: sourceView,
        uniforms: uniformsBuffer
      });
      renderPass.setParameters({
        viewport: [0, 0, destinationWidth, destinationHeight, 0, 1],
        scissorRect: [0, 0, destinationWidth, destinationHeight]
      });
      renderPass.draw({ vertexCount: 3 });
      renderPass.end();
      device.submit();
    } finally {
      destinationView.destroy();
      framebuffer.destroy();
    }
  }
  try {
    for (let baseMipLevel = 1; baseMipLevel < texture.mipLevels; ++baseMipLevel) {
      validateFormatCapabilities(device, texture, ["render", "filter"], "render");
      const sourceMipLevel = baseMipLevel - 1;
      const destinationWidth = Math.max(1, sourceWidth >> 1);
      const destinationHeight = Math.max(1, sourceHeight >> 1);
      const sourceView = texture.createView({
        dimension: viewDimension,
        baseMipLevel: sourceMipLevel,
        mipLevelCount: 1,
        baseArrayLayer: 0,
        arrayLayerCount: texture.depth
      });
      try {
        for (let baseArrayLayer = 0; baseArrayLayer < layerCount; ++baseArrayLayer) {
          renderMipmapLayer(sourceView, baseMipLevel, baseArrayLayer, destinationWidth, destinationHeight);
        }
      } finally {
        sourceView.destroy();
      }
      sourceWidth = destinationWidth;
      sourceHeight = destinationHeight;
    }
  } finally {
    renderPipeline.destroy();
    vertexShader.destroy();
    fragmentShader.destroy();
    sampler.destroy();
    uniformsBuffer.destroy();
  }
}
function getColorAttachmentFormat(format, path, dimension) {
  if (textureFormatDecoder.isColor(format)) {
    return format;
  }
  throw new Error(`Cannot run ${path} mipmap generation for ${dimension} texture with format "${format}". Only color textures can be used for this operation. Required capabilities: color. Actual capabilities: color=false.`);
}
function generateMipmaps3D(device, texture) {
  validateFormatCapabilities(device, texture, ["filter", "store"], "compute");
  const format = getColorAttachmentFormat(texture.format, "compute", texture.dimension);
  const shaderSource = get3DComputeMipmapWGSL(format);
  const destinationTextureLayout = {
    type: "storage",
    name: "destinationTexture",
    group: 0,
    location: 1,
    format,
    viewDimension: "3d",
    access: "write-only"
  };
  const computeShaderLayout = {
    bindings: [COMPUTE_SOURCE_TEXTURE_LAYOUT, destinationTextureLayout, COMPUTE_UNIFORMS_LAYOUT]
  };
  const computeShader = device.createShader({
    id: "mipmap-generation-compute",
    source: shaderSource,
    language: "wgsl",
    stage: "compute"
  });
  const computePipeline = device.createComputePipeline({
    id: `mipmap-generation-compute:${texture.format}`,
    shader: computeShader,
    shaderLayout: computeShaderLayout
  });
  const uniformsBuffer = device.createBuffer({
    byteLength: 32,
    usage: Buffer2.UNIFORM | Buffer2.COPY_DST
  });
  const uniformValues = new Uint32Array(8);
  let sourceWidth = texture.width;
  let sourceHeight = texture.height;
  let sourceDepth = texture.depth;
  try {
    for (let destinationMipLevel = 1; destinationMipLevel < texture.mipLevels; ++destinationMipLevel) {
      validateFormatCapabilities(device, texture, ["filter", "store"], "compute");
      const destinationWidth = Math.max(1, sourceWidth >> 1);
      const destinationHeight = Math.max(1, sourceHeight >> 1);
      const destinationDepth = Math.max(1, sourceDepth >> 1);
      uniformValues[0] = sourceWidth;
      uniformValues[1] = sourceHeight;
      uniformValues[2] = sourceDepth;
      uniformValues[3] = destinationWidth;
      uniformValues[4] = destinationHeight;
      uniformValues[5] = destinationDepth;
      uniformValues[6] = 0;
      uniformsBuffer.write(uniformValues);
      const sourceView = texture.createView({
        dimension: "3d",
        baseMipLevel: destinationMipLevel - 1,
        mipLevelCount: 1,
        baseArrayLayer: 0,
        arrayLayerCount: 1
      });
      const destinationView = texture.createView({
        dimension: "3d",
        baseMipLevel: destinationMipLevel,
        mipLevelCount: 1,
        baseArrayLayer: 0,
        arrayLayerCount: 1
      });
      computePipeline.setBindings({
        sourceTexture: sourceView,
        destinationTexture: destinationView,
        uniforms: uniformsBuffer
      });
      try {
        const workgroupsX = Math.ceil(destinationWidth / WORKGROUP_SIZE.x);
        const workgroupsY = Math.ceil(destinationHeight / WORKGROUP_SIZE.y);
        const workgroupsZ = Math.ceil(destinationDepth / WORKGROUP_SIZE.z);
        const computePass = device.beginComputePass({});
        computePass.setPipeline(computePipeline);
        computePass.dispatch(workgroupsX, workgroupsY, workgroupsZ);
        computePass.end();
        device.submit();
      } finally {
        sourceView.destroy();
        destinationView.destroy();
      }
      sourceWidth = destinationWidth;
      sourceHeight = destinationHeight;
      sourceDepth = destinationDepth;
    }
  } finally {
    computePipeline.destroy();
    computeShader.destroy();
    uniformsBuffer.destroy();
  }
}
function validateFormatCapabilities(device, texture, requiredCapabilities, path) {
  const { format, dimension } = texture;
  const capabilities = device.getTextureFormatCapabilities(format);
  const missingCapabilities = requiredCapabilities.filter((capability) => !capabilities[capability]);
  if (missingCapabilities.length > 0) {
    const required = requiredCapabilities.join(" + ");
    const actual = requiredCapabilities.map((capability) => `${capability}=${capabilities[capability]}`).join(", ");
    throw new Error(`Cannot run ${path} mipmap generation for ${dimension} texture with format "${format}". Required capabilities: ${required}. Actual capabilities: ${actual}.`);
  }
}
function getSourceTextureType(dimension) {
  switch (dimension) {
    case "2d":
      return "texture_2d<f32>";
    case "2d-array":
      return "texture_2d_array<f32>";
    case "cube":
      return "texture_cube<f32>";
    case "cube-array":
      return "texture_cube_array<f32>";
    default:
      throw new Error(`Unsupported render dimension "${dimension}" for mipmap generation.`);
  }
}
function getRenderMipmapWGSL(dimension) {
  const sourceSnippet = getRenderMipmapSampleSnippet(dimension);
  return `
struct MipmapUniforms {
  sourceLayer: u32,
};

fn _touchUniform(uniforms: MipmapUniforms) {
  let unusedSourceLayer = uniforms.sourceLayer;
}

const faceMat = array(
  mat3x3f(
    0.0,  0.0,  -2.0,
    0.0, -2.0,   0.0,
    1.0,  1.0,   1.0
  ),  // pos-x
  mat3x3f(
    0.0,  0.0,   2.0,
    0.0, -2.0,   0.0,
    -1.0,  1.0,  -1.0
  ),  // neg-x
  mat3x3f(
    2.0,  0.0,   0.0,
    0.0,  0.0,   2.0,
    -1.0,  1.0,  -1.0
  ),  // pos-y
  mat3x3f(
    2.0,  0.0,   0.0,
    0.0,  0.0,  -2.0,
    -1.0, -1.0,   1.0
  ),  // neg-y
  mat3x3f(
    2.0,  0.0,   0.0,
    0.0, -2.0,   0.0,
    -1.0,  1.0,   1.0
  ),  // pos-z
  mat3x3f(
    -2.0, 0.0,   0.0,
    0.0, -2.0,   0.0,
    1.0,   1.0,  -1.0
  )   // neg-z
);

struct FragmentInputs {
  @builtin(position) position: vec4f,
  @location(0) texcoord: vec2f
};

struct VertexOutput {
  @builtin(position) position: vec4f,
  @location(0) texcoord: vec2f
};

@group(0) @binding(0) var sourceSampler: sampler;
@group(0) @binding(1) var sourceTexture: ${getSourceTextureType(dimension)};
@group(0) @binding(2) var<uniform> uniforms: MipmapUniforms;

@vertex
fn vertexMain(
  @builtin(vertex_index) vertexIndex: u32
) -> VertexOutput {
  const positions = array(
    vec2f(-1.0, -1.0),
    vec2f(-1.0,  3.0),
    vec2f( 3.0, -1.0)
  );

  let xy = positions[vertexIndex];
  return VertexOutput(
    vec4f(xy, 0.0, 1.0),
    xy * vec2f(0.5, -0.5) + vec2f(0.5)
  );
}

@fragment
fn fragmentMain(fsInput: VertexOutput) -> @location(0) vec4f {
  _touchUniform(uniforms);
  return ${sourceSnippet};
}
`;
}
function getRenderMipmapSampleSnippet(dimension) {
  const layer = "uniforms.sourceLayer";
  switch (dimension) {
    case "2d":
      return "textureSampleLevel(sourceTexture, sourceSampler, fsInput.texcoord, 0.0)";
    case "2d-array":
      return `textureSampleLevel(sourceTexture, sourceSampler, fsInput.texcoord, i32(${layer}), 0.0)`;
    case "cube":
      return `textureSampleLevel(sourceTexture, sourceSampler, faceMat[i32(${layer})] * vec3f(fract(fsInput.texcoord), 1.0), 0.0)`;
    case "cube-array":
      return `textureSampleLevel(sourceTexture, sourceSampler, faceMat[i32(${layer} % 6u)] * vec3f(fract(fsInput.texcoord), 1.0), i32(${layer} / 6u), 0.0)`;
    default:
      throw new Error(`Unsupported render dimension "${dimension}" for mipmap generation.`);
  }
}
function get3DComputeMipmapWGSL(format) {
  return `
struct MipmapUniforms {
  sourceWidth: u32,
  sourceHeight: u32,
  sourceDepth: u32,
  destinationWidth: u32,
  destinationHeight: u32,
  destinationDepth: u32,
  padding: u32,
};

@group(0) @binding(0) var sourceTexture: texture_3d<f32>;
@group(0) @binding(1) var destinationTexture: texture_storage_3d<${format}, write>;
@group(0) @binding(2) var<uniform> uniforms: MipmapUniforms;

@compute @workgroup_size(${WORKGROUP_SIZE.x}, ${WORKGROUP_SIZE.y}, ${WORKGROUP_SIZE.z})
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  if (
    id.x >= uniforms.destinationWidth ||
    id.y >= uniforms.destinationHeight ||
    id.z >= uniforms.destinationDepth
  ) {
    return;
  }

  let sourceBase = id * 2u;
  let sourceX0 = min(sourceBase.x, uniforms.sourceWidth - 1u);
  let sourceY0 = min(sourceBase.y, uniforms.sourceHeight - 1u);
  let sourceZ0 = min(sourceBase.z, uniforms.sourceDepth - 1u);

  let sourceX1 = min(sourceBase.x + 1u, uniforms.sourceWidth - 1u);
  let sourceY1 = min(sourceBase.y + 1u, uniforms.sourceHeight - 1u);
  let sourceZ1 = min(sourceBase.z + 1u, uniforms.sourceDepth - 1u);

  var sum = textureLoad(
    sourceTexture,
    vec3<i32>(i32(sourceX0), i32(sourceY0), i32(sourceZ0)),
    0
  );
  sum += textureLoad(
    sourceTexture,
    vec3<i32>(i32(sourceX1), i32(sourceY0), i32(sourceZ0)),
    0
  );
  sum += textureLoad(
    sourceTexture,
    vec3<i32>(i32(sourceX0), i32(sourceY1), i32(sourceZ0)),
    0
  );
  sum += textureLoad(
    sourceTexture,
    vec3<i32>(i32(sourceX1), i32(sourceY1), i32(sourceZ0)),
    0
  );
  sum += textureLoad(
    sourceTexture,
    vec3<i32>(i32(sourceX0), i32(sourceY0), i32(sourceZ1)),
    0
  );
  sum += textureLoad(
    sourceTexture,
    vec3<i32>(i32(sourceX1), i32(sourceY0), i32(sourceZ1)),
    0
  );
  sum += textureLoad(
    sourceTexture,
    vec3<i32>(i32(sourceX0), i32(sourceY1), i32(sourceZ1)),
    0
  );
  sum += textureLoad(
    sourceTexture,
    vec3<i32>(i32(sourceX1), i32(sourceY1), i32(sourceZ1)),
    0
  );

  textureStore(
    destinationTexture,
    vec3<i32>(i32(id.x), i32(id.y), i32(id.z)),
    vec4<f32>(sum.xyz / 8.0, sum.w / 8.0)
  );
}
`;
}
var RENDER_DIMENSIONS, WORKGROUP_SIZE, RENDER_SOURCE_SAMPLER_LAYOUT, COMPUTE_SOURCE_TEXTURE_LAYOUT, COMPUTE_UNIFORMS_LAYOUT;
var init_generate_mipmaps_webgpu = __esm({
  "../node_modules/@luma.gl/webgpu/dist/adapter/helpers/generate-mipmaps-webgpu.js"() {
    init_dist4();
    RENDER_DIMENSIONS = [
      "2d",
      "2d-array",
      "cube",
      "cube-array"
    ];
    WORKGROUP_SIZE = {
      x: 4,
      y: 4,
      z: 4
    };
    RENDER_SOURCE_SAMPLER_LAYOUT = {
      type: "sampler",
      name: "sourceSampler",
      group: 0,
      location: 0
    };
    COMPUTE_SOURCE_TEXTURE_LAYOUT = {
      type: "texture",
      name: "sourceTexture",
      group: 0,
      location: 0,
      viewDimension: "3d",
      sampleType: "float"
    };
    COMPUTE_UNIFORMS_LAYOUT = {
      type: "uniform",
      name: "uniforms",
      group: 0,
      location: 2
    };
  }
});

// ../node_modules/@luma.gl/webgpu/dist/adapter/helpers/get-bind-group.js
function getBindGroup(device, bindGroupLayout, shaderLayout, bindings, group, label) {
  const entries = getBindGroupEntries(bindings, shaderLayout, group);
  if (entries.length === 0) {
    return null;
  }
  device.pushErrorScope("validation");
  const bindGroup = device.handle.createBindGroup({
    label,
    layout: bindGroupLayout,
    entries
  });
  device.popErrorScope((error) => {
    const summary = formatBindGroupCreationErrorSummary(shaderLayout, bindings, entries, group);
    log.error(`bindGroup creation: ${summary}
Raw WebGPU error: ${error.message}`, bindGroup)();
  });
  return bindGroup;
}
function formatBindGroupCreationErrorSummary(shaderLayout, bindings, entries, group) {
  const expectedBindings = getExpectedBindingsForGroup(shaderLayout, group);
  const expectedByLocation = new Map(expectedBindings.map((bindingSummary) => [bindingSummary.location, bindingSummary]));
  const providedBindings = entries.map((entry) => expectedByLocation.get(entry.binding) || getUnexpectedEntrySummary(entry)).sort(compareBindingSummaries);
  const missingBindings = expectedBindings.filter((bindingSummary) => !providedBindings.some((provided) => provided.location === bindingSummary.location));
  const unexpectedBindings = providedBindings.filter((bindingSummary) => !expectedByLocation.has(bindingSummary.location));
  const unmatchedLogicalBindings = Object.keys(bindings).filter((bindingName) => !resolveGroupBinding(bindingName, bindings, shaderLayout, group)).sort();
  const lines = [
    `bindGroup creation failed for group ${group}: expected ${expectedBindings.length}, provided ${providedBindings.length}`,
    `expected: ${formatBindingSummaryList(expectedBindings)}`,
    `provided: ${formatBindingSummaryList(providedBindings)}`
  ];
  if (missingBindings.length > 0) {
    lines.push(`missing: ${formatBindingSummaryList(missingBindings)}`);
  }
  if (unexpectedBindings.length > 0) {
    lines.push(`unexpected entries: ${formatBindingSummaryList(unexpectedBindings)}`);
  }
  if (unmatchedLogicalBindings.length > 0) {
    lines.push(`unmatched logical bindings: ${unmatchedLogicalBindings.join(", ")}`);
  }
  return lines.join("\n");
}
function getBindGroupEntries(bindings, shaderLayout, group) {
  const entries = [];
  for (const [bindingName, value] of Object.entries(bindings)) {
    const { bindingLayout, isShadowedAlias } = resolveGroupBinding(bindingName, bindings, shaderLayout, group) || { bindingLayout: null, isShadowedAlias: false };
    if (!isShadowedAlias && bindingLayout) {
      const entry = getBindGroupEntry(value, bindingLayout, void 0, bindingName);
      if (!entry) {
        continue;
      }
      entries.push(entry);
      if (value instanceof Texture || value instanceof ExternalTexture) {
        const samplerBindingLayout = getShaderLayoutBinding(shaderLayout, `${bindingName}Sampler`, {
          ignoreWarnings: true
        });
        const samplerEntry = samplerBindingLayout ? samplerBindingLayout.group === group ? getBindGroupEntry(value, samplerBindingLayout, { sampler: true }, bindingName) : null : null;
        if (samplerEntry) {
          entries.push(samplerEntry);
        }
      }
    }
  }
  return entries;
}
function getBindGroupEntry(binding, bindingLayout, options, bindingName = "unknown") {
  const index = bindingLayout.location;
  if (bindingLayout.type === "external-texture" && !(binding instanceof ExternalTexture)) {
    log.warn(`invalid external texture binding ${bindingName}`, binding)();
    return null;
  }
  if (binding instanceof ExternalTexture && !options?.sampler) {
    if (bindingLayout.type !== "external-texture") {
      log.warn(`invalid non-external texture binding ${bindingName}`, binding)();
      return null;
    }
  }
  if (binding instanceof Buffer2) {
    return {
      binding: index,
      resource: {
        buffer: binding.handle
      }
    };
  }
  if (isBufferRangeBinding(binding)) {
    return {
      binding: index,
      resource: {
        buffer: binding.buffer.handle,
        ...binding.offset === void 0 ? {} : { offset: binding.offset },
        ...binding.size === void 0 ? {} : { size: binding.size }
      }
    };
  }
  if (binding instanceof Sampler) {
    return {
      binding: index,
      resource: binding.handle
    };
  }
  if (binding instanceof TextureView) {
    return {
      binding: index,
      resource: binding.handle
    };
  }
  if (binding instanceof Texture) {
    if (options?.sampler) {
      return {
        binding: index,
        resource: binding.sampler.handle
      };
    }
    return {
      binding: index,
      resource: binding.view.handle
    };
  }
  if (binding instanceof ExternalTexture) {
    if (options?.sampler) {
      return {
        binding: index,
        resource: binding.sampler.handle
      };
    }
    return {
      binding: index,
      resource: binding.handle
    };
  }
  log.warn(`invalid binding ${bindingName}`, binding)();
  return null;
}
function isBufferRangeBinding(binding) {
  return binding !== null && typeof binding === "object" && "buffer" in binding && binding.buffer instanceof Buffer2;
}
function getExpectedBindingsForGroup(shaderLayout, group) {
  return shaderLayout.bindings.filter((bindingLayout) => bindingLayout.group === group).map((bindingLayout) => toBindingSummary(bindingLayout)).sort(compareBindingSummaries);
}
function resolveGroupBinding(bindingName, bindings, shaderLayout, group) {
  const exactBindingLayout = shaderLayout.bindings.find((binding) => binding.name === bindingName);
  const bindingLayout = exactBindingLayout || getShaderLayoutBinding(shaderLayout, bindingName, { ignoreWarnings: true });
  const isShadowedAlias = !exactBindingLayout && bindingLayout ? bindingLayout.name in bindings : false;
  if (isShadowedAlias || !bindingLayout || bindingLayout.group !== group) {
    return null;
  }
  return { bindingLayout, isShadowedAlias };
}
function toBindingSummary(bindingLayout) {
  return {
    name: bindingLayout.name,
    location: bindingLayout.location,
    type: bindingLayout.type
  };
}
function getUnexpectedEntrySummary(entry) {
  return {
    name: "?",
    location: entry.binding,
    type: "unknown"
  };
}
function compareBindingSummaries(left, right) {
  if (left.location !== right.location) {
    return left.location - right.location;
  }
  return left.name.localeCompare(right.name);
}
function formatBindingSummaryList(bindings) {
  if (bindings.length === 0) {
    return "none";
  }
  return bindings.map((binding) => `${binding.name}@${binding.location}`).join(", ");
}
var init_get_bind_group = __esm({
  "../node_modules/@luma.gl/webgpu/dist/adapter/helpers/get-bind-group.js"() {
    init_dist4();
  }
});

// ../node_modules/@luma.gl/webgpu/dist/adapter/webgpu-device.js
var webgpu_device_exports = {};
__export(webgpu_device_exports, {
  WebGPUDevice: () => WebGPUDevice
});
function getOptionalAdapterNumber(adapterInfo, property) {
  const value = adapterInfo[property];
  return typeof value === "number" ? value : void 0;
}
function getWebGPUDeviceLimits(limits) {
  const stageSpecificLimits = {
    maxStorageBuffersInVertexStage: limits.maxStorageBuffersInVertexStage ?? limits.maxStorageBuffersPerShaderStage,
    maxStorageBuffersInFragmentStage: limits.maxStorageBuffersInFragmentStage ?? limits.maxStorageBuffersPerShaderStage,
    maxStorageTexturesInVertexStage: limits.maxStorageTexturesInVertexStage ?? limits.maxStorageTexturesPerShaderStage,
    maxStorageTexturesInFragmentStage: limits.maxStorageTexturesInFragmentStage ?? limits.maxStorageTexturesPerShaderStage
  };
  return new Proxy(limits, {
    get(target, property) {
      return typeof property === "string" && property in stageSpecificLimits ? stageSpecificLimits[property] : Reflect.get(target, property, target);
    }
  });
}
function getWebGPUDeviceFeatureLevel(featureLevel) {
  return featureLevel === "best-available" ? "core" : featureLevel || "core";
}
function identifyGPUVendor(vendor, renderer) {
  if (/NVIDIA/i.exec(vendor) || /NVIDIA/i.exec(renderer)) {
    return "nvidia";
  }
  if (/INTEL/i.exec(vendor) || /INTEL/i.exec(renderer)) {
    return "intel";
  }
  if (/Apple/i.exec(vendor) || /Apple/i.exec(renderer)) {
    return "apple";
  }
  if (/AMD/i.exec(vendor) || /AMD/i.exec(renderer) || /ATI/i.exec(vendor) || /ATI/i.exec(renderer)) {
    return "amd";
  }
  return null;
}
function scheduleMicrotask(callback) {
  if (globalThis.queueMicrotask) {
    globalThis.queueMicrotask(callback);
    return;
  }
  Promise.resolve().then(callback).catch(() => {
  });
}
var WebGPUDevice;
var init_webgpu_device = __esm({
  "../node_modules/@luma.gl/webgpu/dist/adapter/webgpu-device.js"() {
    init_dist4();
    init_webgpu_buffer();
    init_webgpu_texture();
    init_webgpu_external_texture();
    init_webgpu_sampler();
    init_webgpu_shader();
    init_webgpu_render_pipeline();
    init_webgpu_render_bundle();
    init_webgpu_framebuffer();
    init_webgpu_compute_pipeline();
    init_webgpu_vertex_array();
    init_webgpu_canvas_context();
    init_webgpu_presentation_context();
    init_webgpu_command_encoder();
    init_webgpu_query_set();
    init_webgpu_pipeline_layout();
    init_webgpu_fence();
    init_webgpu_texture_capabilities();
    init_get_shader_layout_wgsl();
    init_generate_mipmaps_webgpu();
    init_get_bind_group();
    init_cpu_hotspot_profiler();
    WebGPUDevice = class extends Device {
      /** The underlying WebGPU device */
      handle;
      /* The underlying WebGPU adapter */
      adapter;
      /* The underlying WebGPU adapter's info */
      adapterInfo;
      /** type of this device */
      type = "webgpu";
      preferredColorFormat;
      preferredDepthFormat = "depth24plus";
      features;
      wgslLanguageFeatures;
      info;
      limits;
      lost;
      canvasContext = null;
      _isLost = false;
      _defaultSampler = null;
      commandEncoder;
      get [Symbol.toStringTag]() {
        return "WebGPUDevice";
      }
      toString() {
        return `WebGPUDevice(${this.id})`;
      }
      constructor(props, device, adapter, adapterInfo) {
        super({ ...props, id: props.id || "webgpu-device" });
        const canvasContextProps = Device._getCanvasContextProps(props);
        this.preferredColorFormat = canvasContextProps?.colorFormat ?? navigator.gpu.getPreferredCanvasFormat();
        this.handle = device;
        this.adapter = adapter;
        this.adapterInfo = adapterInfo;
        const webgpu = navigator.gpu;
        this.wgslLanguageFeatures = new Set(webgpu.wgslLanguageFeatures ?? []);
        this.info = this._getInfo();
        this.features = this._getFeatures();
        this.limits = getWebGPUDeviceLimits(this.handle.limits);
        device.addEventListener("uncapturederror", (event) => {
          event.preventDefault();
          const errorMessage = event instanceof GPUUncapturedErrorEvent ? event.error.message : "Unknown WebGPU error";
          this.reportError(new Error(errorMessage), this)();
          this.debug();
        });
        this.lost = this.handle.lost.then((lostInfo) => {
          this._isLost = true;
          return { reason: "destroyed", message: lostInfo.message };
        });
        if (canvasContextProps) {
          this.canvasContext = new WebGPUCanvasContext(this, this.adapter, canvasContextProps);
          this.preferredColorFormat = this.canvasContext.colorFormat || this.preferredColorFormat;
        }
        this.commandEncoder = this.createCommandEncoder({});
      }
      // TODO
      // Load the glslang module now so that it is available synchronously when compiling shaders
      // const {glsl = true} = props;
      // this.glslang = glsl && await loadGlslangModule();
      destroy() {
        this._isLost = true;
        this.commandEncoder?.destroy();
        this._defaultSampler?.destroy();
        this._defaultSampler = null;
        this.handle.destroy();
      }
      get isLost() {
        return this._isLost;
      }
      getShaderLayout(source, options) {
        return getShaderLayoutFromWGSL(source, options);
      }
      isVertexFormatSupported(format) {
        const info = this.getVertexFormatInfo(format);
        return !info.webglOnly;
      }
      createBuffer(props) {
        const newProps = this._normalizeBufferProps(props);
        return new WebGPUBuffer(this, newProps);
      }
      createTexture(props) {
        return new WebGPUTexture(this, props);
      }
      createExternalTexture(props) {
        return new WebGPUExternalTexture(this, props);
      }
      createShader(props) {
        return new WebGPUShader(this, props);
      }
      createSampler(props) {
        return new WebGPUSampler(this, props);
      }
      getDefaultSampler() {
        this._defaultSampler ||= new WebGPUSampler(this, {
          id: `${this.id}-default-sampler`
        });
        return this._defaultSampler;
      }
      createRenderPipeline(props) {
        return new WebGPURenderPipeline(this, props);
      }
      createFramebuffer(props) {
        return new WebGPUFramebuffer(this, props);
      }
      createComputePipeline(props) {
        return new WebGPUComputePipeline(this, props);
      }
      /** Creates an encoder for reusable WebGPU draw commands. */
      createRenderBundleEncoder(props = {}) {
        return new WebGPURenderBundleEncoder(this, props);
      }
      createVertexArray(props) {
        return new WebGPUVertexArray(this, props);
      }
      createCommandEncoder(props) {
        return new WebGPUCommandEncoder(this, props);
      }
      writeBufferViaCommandEncoder(commandEncoder, destinationBuffer, data, byteOffset = 0) {
        const webgpuCommandEncoder = commandEncoder;
        const uploadData = ArrayBuffer.isView(data) ? new Uint8Array(data.buffer, data.byteOffset, data.byteLength) : new Uint8Array(data);
        const uploadBuffer = this.createBuffer({
          usage: Buffer2.COPY_SRC,
          data: uploadData
        });
        webgpuCommandEncoder.trackTransientUploadBuffer(uploadBuffer);
        webgpuCommandEncoder.copyBufferToBuffer({
          sourceBuffer: uploadBuffer,
          destinationBuffer,
          destinationOffset: byteOffset,
          size: uploadData.byteLength
        });
      }
      // WebGPU specifics
      createTransformFeedback(props) {
        throw new Error("Transform feedback not supported in WebGPU");
      }
      createQuerySet(props) {
        return new WebGPUQuerySet(this, props);
      }
      createFence() {
        return new WebGPUFence(this);
      }
      createCanvasContext(props) {
        return new WebGPUCanvasContext(this, this.adapter, props);
      }
      createPresentationContext(props) {
        return new WebGPUPresentationContext(this, props);
      }
      createPipelineLayout(props) {
        return new WebGPUPipelineLayout(this, props);
      }
      generateMipmapsWebGPU(texture) {
        generateMipmapsWebGPU(this, texture);
      }
      _createBindGroupLayoutWebGPU(pipeline, group) {
        return pipeline.handle.getBindGroupLayout(group);
      }
      _createBindGroupWebGPU(bindGroupLayout, shaderLayout, bindings, group, label) {
        if (Object.keys(bindings).length === 0) {
          return this.handle.createBindGroup({
            label,
            layout: bindGroupLayout,
            entries: []
          });
        }
        return getBindGroup(this, bindGroupLayout, shaderLayout, bindings, group, label);
      }
      submit(commandBuffer) {
        let submittedCommandEncoder = null;
        if (!commandBuffer) {
          ({ submittedCommandEncoder, commandBuffer } = this._finalizeDefaultCommandEncoderForSubmit());
        }
        const profiler = getCpuHotspotProfiler2(this);
        const startTime = profiler ? getTimestamp2() : 0;
        const submitReason = getCpuHotspotSubmitReason(this);
        const transientUploadBuffers = commandBuffer.transientUploadBuffers;
        let didSubmit = false;
        try {
          this.pushErrorScope("validation");
          const queueSubmitStartTime = profiler ? getTimestamp2() : 0;
          this.handle.queue.submit([commandBuffer.handle]);
          didSubmit = true;
          if (profiler) {
            profiler.queueSubmitCount = (profiler.queueSubmitCount || 0) + 1;
            profiler.queueSubmitTimeMs = (profiler.queueSubmitTimeMs || 0) + (getTimestamp2() - queueSubmitStartTime);
          }
          this.popErrorScope((error) => {
            this.reportError(new Error(`${this} command submission: ${error.message}`), this)();
            this.debug();
          });
          if (submittedCommandEncoder) {
            const submitResolveKickoffStartTime = profiler ? getTimestamp2() : 0;
            scheduleMicrotask(() => {
              submittedCommandEncoder.resolveTimeProfilingQuerySet().then(() => {
                this.commandEncoder._gpuTimeMs = submittedCommandEncoder._gpuTimeMs;
              }).catch(() => {
              });
            });
            if (profiler) {
              profiler.submitResolveKickoffCount = (profiler.submitResolveKickoffCount || 0) + 1;
              profiler.submitResolveKickoffTimeMs = (profiler.submitResolveKickoffTimeMs || 0) + (getTimestamp2() - submitResolveKickoffStartTime);
            }
          }
        } finally {
          if (transientUploadBuffers.length) {
            if (didSubmit) {
              this.handle.queue.onSubmittedWorkDone().then(() => {
                for (const uploadBuffer of transientUploadBuffers) {
                  uploadBuffer.destroy();
                }
              }).catch(() => {
                for (const uploadBuffer of transientUploadBuffers) {
                  uploadBuffer.destroy();
                }
              });
            } else {
              for (const uploadBuffer of transientUploadBuffers) {
                uploadBuffer.destroy();
              }
            }
          }
          if (profiler) {
            profiler.submitCount = (profiler.submitCount || 0) + 1;
            profiler.submitTimeMs = (profiler.submitTimeMs || 0) + (getTimestamp2() - startTime);
            const reasonCountKey = submitReason === "query-readback" ? "queryReadbackSubmitCount" : "defaultSubmitCount";
            const reasonTimeKey = submitReason === "query-readback" ? "queryReadbackSubmitTimeMs" : "defaultSubmitTimeMs";
            profiler[reasonCountKey] = (profiler[reasonCountKey] || 0) + 1;
            profiler[reasonTimeKey] = (profiler[reasonTimeKey] || 0) + (getTimestamp2() - startTime);
          }
          const commandBufferDestroyStartTime = profiler ? getTimestamp2() : 0;
          commandBuffer.destroy();
          if (profiler) {
            profiler.commandBufferDestroyCount = (profiler.commandBufferDestroyCount || 0) + 1;
            profiler.commandBufferDestroyTimeMs = (profiler.commandBufferDestroyTimeMs || 0) + (getTimestamp2() - commandBufferDestroyStartTime);
          }
        }
      }
      _finalizeDefaultCommandEncoderForSubmit() {
        const submittedCommandEncoder = this.commandEncoder;
        if (submittedCommandEncoder.getTimeProfilingSlotCount() > 0 && submittedCommandEncoder.getTimeProfilingQuerySet() instanceof WebGPUQuerySet) {
          const querySet = submittedCommandEncoder.getTimeProfilingQuerySet();
          querySet._encodeResolveToReadBuffer(submittedCommandEncoder, {
            firstQuery: 0,
            queryCount: submittedCommandEncoder.getTimeProfilingSlotCount()
          });
        }
        const commandBuffer = submittedCommandEncoder.finish();
        this.commandEncoder.destroy();
        this.commandEncoder = this.createCommandEncoder({
          id: submittedCommandEncoder.props.id,
          timeProfilingQuerySet: submittedCommandEncoder.getTimeProfilingQuerySet()
        });
        return { submittedCommandEncoder, commandBuffer };
      }
      // WebGPU specific
      pushErrorScope(scope) {
        if (!this.props.debug) {
          return;
        }
        const profiler = getCpuHotspotProfiler2(this);
        const startTime = profiler ? getTimestamp2() : 0;
        this.handle.pushErrorScope(scope);
        if (profiler) {
          profiler.errorScopePushCount = (profiler.errorScopePushCount || 0) + 1;
          profiler.errorScopeTimeMs = (profiler.errorScopeTimeMs || 0) + (getTimestamp2() - startTime);
        }
      }
      popErrorScope(handler) {
        if (!this.props.debug) {
          return Promise.resolve();
        }
        const profiler = getCpuHotspotProfiler2(this);
        const startTime = profiler ? getTimestamp2() : 0;
        const errorScopePromise = this.handle.popErrorScope().then((error) => {
          if (error) {
            handler(error);
          }
        }).catch((error) => {
          if (this.shouldIgnoreDroppedInstanceError(error, "popErrorScope")) {
            return;
          }
          const errorMessage = error instanceof Error ? error.message : String(error);
          this.reportError(new Error(`${this} popErrorScope failed: ${errorMessage}`), this)();
          this.debug();
        });
        if (profiler) {
          profiler.errorScopePopCount = (profiler.errorScopePopCount || 0) + 1;
          profiler.errorScopeTimeMs = (profiler.errorScopeTimeMs || 0) + (getTimestamp2() - startTime);
        }
        return errorScopePromise;
      }
      // PRIVATE METHODS
      _getInfo() {
        const [driver, driverVersion] = (this.adapterInfo.driver || "").split(" Version ");
        const vendor = this.adapterInfo.vendor || this.adapter.__brand || "unknown";
        const renderer = driver || "";
        const version = driverVersion || "";
        const fallback = Boolean(this.adapterInfo.isFallbackAdapter ?? this.adapter.isFallbackAdapter ?? false);
        const softwareRenderer = /SwiftShader/i.test(`${vendor} ${renderer} ${this.adapterInfo.architecture || ""}`);
        const gpuArchitecture = this.adapterInfo.architecture || "unknown";
        const gpu = identifyGPUVendor(vendor, renderer) ?? (softwareRenderer || fallback ? "software" : "unknown");
        const gpuBackend = this.adapterInfo.backend || "unknown";
        const gpuType = (this.adapterInfo.type || "").split(" ")[0].toLowerCase() || (softwareRenderer || fallback ? "cpu" : "unknown");
        return {
          type: "webgpu",
          vendor,
          renderer,
          version,
          gpu,
          gpuType,
          gpuBackend,
          gpuArchitecture,
          fallback,
          featureLevel: getWebGPUDeviceFeatureLevel(this.props.featureLevel),
          subgroupMinSize: getOptionalAdapterNumber(this.adapterInfo, "subgroupMinSize"),
          subgroupMaxSize: getOptionalAdapterNumber(this.adapterInfo, "subgroupMaxSize"),
          shadingLanguage: "wgsl",
          shadingLanguageVersion: 100
        };
      }
      shouldIgnoreDroppedInstanceError(error, operation) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        return errorMessage.includes("Instance dropped") && (!operation || errorMessage.includes(operation)) && (this._isLost || this.info.gpu === "software" || this.info.gpuType === "cpu" || Boolean(this.info.fallback));
      }
      _getFeatures() {
        const features = new Set(this.handle.features);
        if (features.has("depth-clamping")) {
          features.delete("depth-clamping");
          features.add("depth-clip-control");
        }
        if (features.has("texture-compression-bc")) {
          features.add("texture-compression-bc5-webgl");
        }
        if (this.handle.features.has("chromium-experimental-norm16-texture-formats")) {
          features.add("norm16-renderable-webgl");
        }
        if (this.handle.features.has("chromium-experimental-snorm16-texture-formats")) {
          features.add("snorm16-renderable-webgl");
        }
        const WEBGPU_ALWAYS_FEATURES = [
          "compilation-status-async-webgl",
          "float32-renderable-webgl",
          "float16-renderable-webgl",
          "float16-filterable-webgl",
          "norm16-renderable-webgl",
          "texture-filterable-anisotropic-webgl",
          "shader-noperspective-interpolation-webgl"
        ];
        for (const feature of WEBGPU_ALWAYS_FEATURES) {
          features.add(feature);
        }
        if (isHTMLInCanvasSupported() && typeof this.handle.queue.copyElementImageToTexture === "function") {
          features.add("html-in-canvas");
        }
        return new DeviceFeatures(Array.from(features), this.props._disabledFeatures);
      }
      _getDeviceSpecificTextureFormatCapabilities(capabilities) {
        return getWebGPUTextureFormatCapabilities(capabilities.format, this.features, getWebGPUDeviceFeatureLevel(this.props.featureLevel));
      }
    };
  }
});

// ../node_modules/@luma.gl/webgpu/dist/adapter/webgpu-adapter.js
init_dist4();
var CORE_FEATURES_AND_LIMITS = "core-features-and-limits";
var WEBGPU_SUPPORTED_LIMIT_NAMES = [
  "maxTextureDimension1D",
  "maxTextureDimension2D",
  "maxTextureDimension3D",
  "maxTextureArrayLayers",
  "maxBindGroups",
  "maxBindGroupsPlusVertexBuffers",
  "maxBindingsPerBindGroup",
  "maxDynamicUniformBuffersPerPipelineLayout",
  "maxDynamicStorageBuffersPerPipelineLayout",
  "maxSampledTexturesPerShaderStage",
  "maxSamplersPerShaderStage",
  "maxStorageBuffersPerShaderStage",
  "maxStorageBuffersInVertexStage",
  "maxStorageBuffersInFragmentStage",
  "maxStorageTexturesPerShaderStage",
  "maxStorageTexturesInVertexStage",
  "maxStorageTexturesInFragmentStage",
  "maxUniformBuffersPerShaderStage",
  "maxUniformBufferBindingSize",
  "maxStorageBufferBindingSize",
  "minUniformBufferOffsetAlignment",
  "minStorageBufferOffsetAlignment",
  "maxVertexBuffers",
  "maxBufferSize",
  "maxVertexAttributes",
  "maxVertexBufferArrayStride",
  "maxInterStageShaderVariables",
  "maxColorAttachments",
  "maxColorAttachmentBytesPerSample",
  "maxComputeWorkgroupStorageSize",
  "maxComputeInvocationsPerWorkgroup",
  "maxComputeWorkgroupSizeX",
  "maxComputeWorkgroupSizeY",
  "maxComputeWorkgroupSizeZ",
  "maxComputeWorkgroupsPerDimension",
  "maxImmediateSize"
];
function getRequiredWebGPULimits(supportedLimits) {
  const requiredLimits = {};
  for (const limitName of WEBGPU_SUPPORTED_LIMIT_NAMES) {
    const limitValue = supportedLimits[limitName];
    if (typeof limitValue === "number") {
      requiredLimits[limitName] = limitValue;
    }
  }
  return requiredLimits;
}
function getWebGPUFeatureLevel(props) {
  return props.featureLevel ?? "core";
}
function getWebGPURequestAdapterOptions(props) {
  const featureLevel = getWebGPUFeatureLevel(props);
  const options = {
    featureLevel: featureLevel === "compatibility" || featureLevel === "best-available" ? "compatibility" : "core"
  };
  if (props.powerPreference && props.powerPreference !== "default") {
    options.powerPreference = props.powerPreference;
  }
  if (props.xrCompatible) {
    options.xrCompatible = true;
  }
  return options;
}
function getRequiredWebGPUFeatures(supportedFeatures, featureLevel, optionalFeatures = []) {
  if (featureLevel === "max") {
    return Array.from(supportedFeatures);
  }
  const requiredFeatures = [];
  if (featureLevel === "best-available" && supportedFeatures.has(CORE_FEATURES_AND_LIMITS)) {
    requiredFeatures.push(CORE_FEATURES_AND_LIMITS);
  }
  for (const optionalFeature of optionalFeatures) {
    const feature = optionalFeature;
    if (supportedFeatures.has(feature) && !requiredFeatures.includes(feature)) {
      requiredFeatures.push(feature);
    }
  }
  return requiredFeatures;
}
function getEffectiveWebGPUFeatureLevel(requestedFeatureLevel, deviceFeatures) {
  if ((requestedFeatureLevel === "compatibility" || requestedFeatureLevel === "best-available") && deviceFeatures.has(CORE_FEATURES_AND_LIMITS)) {
    return "core";
  }
  return requestedFeatureLevel === "best-available" ? "compatibility" : requestedFeatureLevel;
}
var WebGPUAdapter = class extends Adapter {
  /** type of device's created by this adapter */
  type = "webgpu";
  isSupported() {
    return Boolean(typeof navigator !== "undefined" && navigator.gpu);
  }
  isDeviceHandle(handle) {
    if (typeof GPUDevice !== "undefined" && handle instanceof GPUDevice) {
      return true;
    }
    if (handle?.queue) {
      return true;
    }
    return false;
  }
  async create(props) {
    if (!navigator.gpu) {
      throw new Error("WebGPU not available. Recent Chrome browsers should work.");
    }
    const requestedFeatureLevel = getWebGPUFeatureLevel(props);
    const requestAdapterOptions = getWebGPURequestAdapterOptions(props);
    const adapter = await this.requestGPUAdapter(requestAdapterOptions);
    if (!adapter) {
      throw new Error("Failed to request WebGPU adapter");
    }
    const adapterInfo = adapter.info || // @ts-ignore
    await adapter.requestAdapterInfo?.();
    const deviceDescriptor = {};
    const requiredFeatures = getRequiredWebGPUFeatures(adapter.features, requestedFeatureLevel, props.optionalFeatures);
    if (requiredFeatures.length > 0) {
      deviceDescriptor.requiredFeatures = requiredFeatures;
    }
    if (requestedFeatureLevel === "max") {
      deviceDescriptor.requiredLimits = getRequiredWebGPULimits(adapter.limits);
    }
    const gpuDevice = await adapter.requestDevice(deviceDescriptor);
    const { WebGPUDevice: WebGPUDevice2 } = await Promise.resolve().then(() => (init_webgpu_device(), webgpu_device_exports));
    const featureLevel = getEffectiveWebGPUFeatureLevel(requestedFeatureLevel, gpuDevice.features);
    const deviceProps2 = { ...props, featureLevel };
    log.groupCollapsed(1, "WebGPUDevice created")();
    try {
      const device = new WebGPUDevice2(deviceProps2, gpuDevice, adapter, adapterInfo);
      log.probe(1, "Device created. For more info, set chrome://flags/#enable-webgpu-developer-features")();
      log.table(1, device.info)();
      return device;
    } finally {
      log.groupEnd(1)();
    }
  }
  async attach(handle) {
    throw new Error("WebGPUAdapter.attach() not implemented");
  }
  /** Requests a fresh native adapter for every device creation. */
  requestGPUAdapter(requestAdapterOptions) {
    return navigator.gpu.requestAdapter(requestAdapterOptions);
  }
};
var webgpuAdapter = new WebGPUAdapter();

// luma.js
var deviceProps = {
  type: "webgpu",
  adapters: [webgpuAdapter]
};
export default deviceProps;
