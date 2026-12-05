"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server/index.ts
var import_node_http = __toESM(require("node:http"));
var import_node_fs = __toESM(require("node:fs"));
var import_node_path = __toESM(require("node:path"));

// ../../../opt/npm-tools/node_modules/zod/v3/external.js
var external_exports = {};
__export(external_exports, {
  BRAND: () => BRAND,
  DIRTY: () => DIRTY,
  EMPTY_PATH: () => EMPTY_PATH,
  INVALID: () => INVALID,
  NEVER: () => NEVER,
  OK: () => OK,
  ParseStatus: () => ParseStatus,
  Schema: () => ZodType,
  ZodAny: () => ZodAny,
  ZodArray: () => ZodArray,
  ZodBigInt: () => ZodBigInt,
  ZodBoolean: () => ZodBoolean,
  ZodBranded: () => ZodBranded,
  ZodCatch: () => ZodCatch,
  ZodDate: () => ZodDate,
  ZodDefault: () => ZodDefault,
  ZodDiscriminatedUnion: () => ZodDiscriminatedUnion,
  ZodEffects: () => ZodEffects,
  ZodEnum: () => ZodEnum,
  ZodError: () => ZodError,
  ZodFirstPartyTypeKind: () => ZodFirstPartyTypeKind,
  ZodFunction: () => ZodFunction,
  ZodIntersection: () => ZodIntersection,
  ZodIssueCode: () => ZodIssueCode,
  ZodLazy: () => ZodLazy,
  ZodLiteral: () => ZodLiteral,
  ZodMap: () => ZodMap,
  ZodNaN: () => ZodNaN,
  ZodNativeEnum: () => ZodNativeEnum,
  ZodNever: () => ZodNever,
  ZodNull: () => ZodNull,
  ZodNullable: () => ZodNullable,
  ZodNumber: () => ZodNumber,
  ZodObject: () => ZodObject,
  ZodOptional: () => ZodOptional,
  ZodParsedType: () => ZodParsedType,
  ZodPipeline: () => ZodPipeline,
  ZodPromise: () => ZodPromise,
  ZodReadonly: () => ZodReadonly,
  ZodRecord: () => ZodRecord,
  ZodSchema: () => ZodType,
  ZodSet: () => ZodSet,
  ZodString: () => ZodString,
  ZodSymbol: () => ZodSymbol,
  ZodTransformer: () => ZodEffects,
  ZodTuple: () => ZodTuple,
  ZodType: () => ZodType,
  ZodUndefined: () => ZodUndefined,
  ZodUnion: () => ZodUnion,
  ZodUnknown: () => ZodUnknown,
  ZodVoid: () => ZodVoid,
  addIssueToContext: () => addIssueToContext,
  any: () => anyType,
  array: () => arrayType,
  bigint: () => bigIntType,
  boolean: () => booleanType,
  coerce: () => coerce,
  custom: () => custom,
  date: () => dateType,
  datetimeRegex: () => datetimeRegex,
  defaultErrorMap: () => en_default,
  discriminatedUnion: () => discriminatedUnionType,
  effect: () => effectsType,
  enum: () => enumType,
  function: () => functionType,
  getErrorMap: () => getErrorMap,
  getParsedType: () => getParsedType,
  instanceof: () => instanceOfType,
  intersection: () => intersectionType,
  isAborted: () => isAborted,
  isAsync: () => isAsync,
  isDirty: () => isDirty,
  isValid: () => isValid,
  late: () => late,
  lazy: () => lazyType,
  literal: () => literalType,
  makeIssue: () => makeIssue,
  map: () => mapType,
  nan: () => nanType,
  nativeEnum: () => nativeEnumType,
  never: () => neverType,
  null: () => nullType,
  nullable: () => nullableType,
  number: () => numberType,
  object: () => objectType,
  objectUtil: () => objectUtil,
  oboolean: () => oboolean,
  onumber: () => onumber,
  optional: () => optionalType,
  ostring: () => ostring,
  pipeline: () => pipelineType,
  preprocess: () => preprocessType,
  promise: () => promiseType,
  quotelessJson: () => quotelessJson,
  record: () => recordType,
  set: () => setType,
  setErrorMap: () => setErrorMap,
  strictObject: () => strictObjectType,
  string: () => stringType,
  symbol: () => symbolType,
  transformer: () => effectsType,
  tuple: () => tupleType,
  undefined: () => undefinedType,
  union: () => unionType,
  unknown: () => unknownType,
  util: () => util,
  void: () => voidType
});

// ../../../opt/npm-tools/node_modules/zod/v3/helpers/util.js
var util;
(function(util2) {
  util2.assertEqual = (_) => {
  };
  function assertIs(_arg) {
  }
  util2.assertIs = assertIs;
  function assertNever(_x) {
    throw new Error();
  }
  util2.assertNever = assertNever;
  util2.arrayToEnum = (items) => {
    const obj = {};
    for (const item of items) {
      obj[item] = item;
    }
    return obj;
  };
  util2.getValidEnumValues = (obj) => {
    const validKeys = util2.objectKeys(obj).filter((k) => typeof obj[obj[k]] !== "number");
    const filtered = {};
    for (const k of validKeys) {
      filtered[k] = obj[k];
    }
    return util2.objectValues(filtered);
  };
  util2.objectValues = (obj) => {
    return util2.objectKeys(obj).map(function(e) {
      return obj[e];
    });
  };
  util2.objectKeys = typeof Object.keys === "function" ? (obj) => Object.keys(obj) : (object) => {
    const keys = [];
    for (const key in object) {
      if (Object.prototype.hasOwnProperty.call(object, key)) {
        keys.push(key);
      }
    }
    return keys;
  };
  util2.find = (arr, checker) => {
    for (const item of arr) {
      if (checker(item))
        return item;
    }
    return void 0;
  };
  util2.isInteger = typeof Number.isInteger === "function" ? (val) => Number.isInteger(val) : (val) => typeof val === "number" && Number.isFinite(val) && Math.floor(val) === val;
  function joinValues(array, separator = " | ") {
    return array.map((val) => typeof val === "string" ? `'${val}'` : val).join(separator);
  }
  util2.joinValues = joinValues;
  util2.jsonStringifyReplacer = (_, value) => {
    if (typeof value === "bigint") {
      return value.toString();
    }
    return value;
  };
})(util || (util = {}));
var objectUtil;
(function(objectUtil2) {
  objectUtil2.mergeShapes = (first, second) => {
    return {
      ...first,
      ...second
      // second overwrites first
    };
  };
})(objectUtil || (objectUtil = {}));
var ZodParsedType = util.arrayToEnum([
  "string",
  "nan",
  "number",
  "integer",
  "float",
  "boolean",
  "date",
  "bigint",
  "symbol",
  "function",
  "undefined",
  "null",
  "array",
  "object",
  "unknown",
  "promise",
  "void",
  "never",
  "map",
  "set"
]);
var getParsedType = (data) => {
  const t = typeof data;
  switch (t) {
    case "undefined":
      return ZodParsedType.undefined;
    case "string":
      return ZodParsedType.string;
    case "number":
      return Number.isNaN(data) ? ZodParsedType.nan : ZodParsedType.number;
    case "boolean":
      return ZodParsedType.boolean;
    case "function":
      return ZodParsedType.function;
    case "bigint":
      return ZodParsedType.bigint;
    case "symbol":
      return ZodParsedType.symbol;
    case "object":
      if (Array.isArray(data)) {
        return ZodParsedType.array;
      }
      if (data === null) {
        return ZodParsedType.null;
      }
      if (data.then && typeof data.then === "function" && data.catch && typeof data.catch === "function") {
        return ZodParsedType.promise;
      }
      if (typeof Map !== "undefined" && data instanceof Map) {
        return ZodParsedType.map;
      }
      if (typeof Set !== "undefined" && data instanceof Set) {
        return ZodParsedType.set;
      }
      if (typeof Date !== "undefined" && data instanceof Date) {
        return ZodParsedType.date;
      }
      return ZodParsedType.object;
    default:
      return ZodParsedType.unknown;
  }
};

// ../../../opt/npm-tools/node_modules/zod/v3/ZodError.js
var ZodIssueCode = util.arrayToEnum([
  "invalid_type",
  "invalid_literal",
  "custom",
  "invalid_union",
  "invalid_union_discriminator",
  "invalid_enum_value",
  "unrecognized_keys",
  "invalid_arguments",
  "invalid_return_type",
  "invalid_date",
  "invalid_string",
  "too_small",
  "too_big",
  "invalid_intersection_types",
  "not_multiple_of",
  "not_finite"
]);
var quotelessJson = (obj) => {
  const json = JSON.stringify(obj, null, 2);
  return json.replace(/"([^"]+)":/g, "$1:");
};
var ZodError = class _ZodError extends Error {
  get errors() {
    return this.issues;
  }
  constructor(issues) {
    super();
    this.issues = [];
    this.addIssue = (sub) => {
      this.issues = [...this.issues, sub];
    };
    this.addIssues = (subs = []) => {
      this.issues = [...this.issues, ...subs];
    };
    const actualProto = new.target.prototype;
    if (Object.setPrototypeOf) {
      Object.setPrototypeOf(this, actualProto);
    } else {
      this.__proto__ = actualProto;
    }
    this.name = "ZodError";
    this.issues = issues;
  }
  format(_mapper) {
    const mapper = _mapper || function(issue) {
      return issue.message;
    };
    const fieldErrors = { _errors: [] };
    const processError = (error) => {
      for (const issue of error.issues) {
        if (issue.code === "invalid_union") {
          issue.unionErrors.map(processError);
        } else if (issue.code === "invalid_return_type") {
          processError(issue.returnTypeError);
        } else if (issue.code === "invalid_arguments") {
          processError(issue.argumentsError);
        } else if (issue.path.length === 0) {
          fieldErrors._errors.push(mapper(issue));
        } else {
          let curr = fieldErrors;
          let i = 0;
          while (i < issue.path.length) {
            const el = issue.path[i];
            const terminal = i === issue.path.length - 1;
            if (!terminal) {
              curr[el] = curr[el] || { _errors: [] };
            } else {
              curr[el] = curr[el] || { _errors: [] };
              curr[el]._errors.push(mapper(issue));
            }
            curr = curr[el];
            i++;
          }
        }
      }
    };
    processError(this);
    return fieldErrors;
  }
  static assert(value) {
    if (!(value instanceof _ZodError)) {
      throw new Error(`Not a ZodError: ${value}`);
    }
  }
  toString() {
    return this.message;
  }
  get message() {
    return JSON.stringify(this.issues, util.jsonStringifyReplacer, 2);
  }
  get isEmpty() {
    return this.issues.length === 0;
  }
  flatten(mapper = (issue) => issue.message) {
    const fieldErrors = {};
    const formErrors = [];
    for (const sub of this.issues) {
      if (sub.path.length > 0) {
        const firstEl = sub.path[0];
        fieldErrors[firstEl] = fieldErrors[firstEl] || [];
        fieldErrors[firstEl].push(mapper(sub));
      } else {
        formErrors.push(mapper(sub));
      }
    }
    return { formErrors, fieldErrors };
  }
  get formErrors() {
    return this.flatten();
  }
};
ZodError.create = (issues) => {
  const error = new ZodError(issues);
  return error;
};

// ../../../opt/npm-tools/node_modules/zod/v3/locales/en.js
var errorMap = (issue, _ctx) => {
  let message;
  switch (issue.code) {
    case ZodIssueCode.invalid_type:
      if (issue.received === ZodParsedType.undefined) {
        message = "Required";
      } else {
        message = `Expected ${issue.expected}, received ${issue.received}`;
      }
      break;
    case ZodIssueCode.invalid_literal:
      message = `Invalid literal value, expected ${JSON.stringify(issue.expected, util.jsonStringifyReplacer)}`;
      break;
    case ZodIssueCode.unrecognized_keys:
      message = `Unrecognized key(s) in object: ${util.joinValues(issue.keys, ", ")}`;
      break;
    case ZodIssueCode.invalid_union:
      message = `Invalid input`;
      break;
    case ZodIssueCode.invalid_union_discriminator:
      message = `Invalid discriminator value. Expected ${util.joinValues(issue.options)}`;
      break;
    case ZodIssueCode.invalid_enum_value:
      message = `Invalid enum value. Expected ${util.joinValues(issue.options)}, received '${issue.received}'`;
      break;
    case ZodIssueCode.invalid_arguments:
      message = `Invalid function arguments`;
      break;
    case ZodIssueCode.invalid_return_type:
      message = `Invalid function return type`;
      break;
    case ZodIssueCode.invalid_date:
      message = `Invalid date`;
      break;
    case ZodIssueCode.invalid_string:
      if (typeof issue.validation === "object") {
        if ("includes" in issue.validation) {
          message = `Invalid input: must include "${issue.validation.includes}"`;
          if (typeof issue.validation.position === "number") {
            message = `${message} at one or more positions greater than or equal to ${issue.validation.position}`;
          }
        } else if ("startsWith" in issue.validation) {
          message = `Invalid input: must start with "${issue.validation.startsWith}"`;
        } else if ("endsWith" in issue.validation) {
          message = `Invalid input: must end with "${issue.validation.endsWith}"`;
        } else {
          util.assertNever(issue.validation);
        }
      } else if (issue.validation !== "regex") {
        message = `Invalid ${issue.validation}`;
      } else {
        message = "Invalid";
      }
      break;
    case ZodIssueCode.too_small:
      if (issue.type === "array")
        message = `Array must contain ${issue.exact ? "exactly" : issue.inclusive ? `at least` : `more than`} ${issue.minimum} element(s)`;
      else if (issue.type === "string")
        message = `String must contain ${issue.exact ? "exactly" : issue.inclusive ? `at least` : `over`} ${issue.minimum} character(s)`;
      else if (issue.type === "number")
        message = `Number must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${issue.minimum}`;
      else if (issue.type === "bigint")
        message = `Number must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${issue.minimum}`;
      else if (issue.type === "date")
        message = `Date must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${new Date(Number(issue.minimum))}`;
      else
        message = "Invalid input";
      break;
    case ZodIssueCode.too_big:
      if (issue.type === "array")
        message = `Array must contain ${issue.exact ? `exactly` : issue.inclusive ? `at most` : `less than`} ${issue.maximum} element(s)`;
      else if (issue.type === "string")
        message = `String must contain ${issue.exact ? `exactly` : issue.inclusive ? `at most` : `under`} ${issue.maximum} character(s)`;
      else if (issue.type === "number")
        message = `Number must be ${issue.exact ? `exactly` : issue.inclusive ? `less than or equal to` : `less than`} ${issue.maximum}`;
      else if (issue.type === "bigint")
        message = `BigInt must be ${issue.exact ? `exactly` : issue.inclusive ? `less than or equal to` : `less than`} ${issue.maximum}`;
      else if (issue.type === "date")
        message = `Date must be ${issue.exact ? `exactly` : issue.inclusive ? `smaller than or equal to` : `smaller than`} ${new Date(Number(issue.maximum))}`;
      else
        message = "Invalid input";
      break;
    case ZodIssueCode.custom:
      message = `Invalid input`;
      break;
    case ZodIssueCode.invalid_intersection_types:
      message = `Intersection results could not be merged`;
      break;
    case ZodIssueCode.not_multiple_of:
      message = `Number must be a multiple of ${issue.multipleOf}`;
      break;
    case ZodIssueCode.not_finite:
      message = "Number must be finite";
      break;
    default:
      message = _ctx.defaultError;
      util.assertNever(issue);
  }
  return { message };
};
var en_default = errorMap;

// ../../../opt/npm-tools/node_modules/zod/v3/errors.js
var overrideErrorMap = en_default;
function setErrorMap(map) {
  overrideErrorMap = map;
}
function getErrorMap() {
  return overrideErrorMap;
}

// ../../../opt/npm-tools/node_modules/zod/v3/helpers/parseUtil.js
var makeIssue = (params) => {
  const { data, path: path2, errorMaps, issueData } = params;
  const fullPath = [...path2, ...issueData.path || []];
  const fullIssue = {
    ...issueData,
    path: fullPath
  };
  if (issueData.message !== void 0) {
    return {
      ...issueData,
      path: fullPath,
      message: issueData.message
    };
  }
  let errorMessage = "";
  const maps = errorMaps.filter((m) => !!m).slice().reverse();
  for (const map of maps) {
    errorMessage = map(fullIssue, { data, defaultError: errorMessage }).message;
  }
  return {
    ...issueData,
    path: fullPath,
    message: errorMessage
  };
};
var EMPTY_PATH = [];
function addIssueToContext(ctx, issueData) {
  const overrideMap = getErrorMap();
  const issue = makeIssue({
    issueData,
    data: ctx.data,
    path: ctx.path,
    errorMaps: [
      ctx.common.contextualErrorMap,
      // contextual error map is first priority
      ctx.schemaErrorMap,
      // then schema-bound map if available
      overrideMap,
      // then global override map
      overrideMap === en_default ? void 0 : en_default
      // then global default map
    ].filter((x) => !!x)
  });
  ctx.common.issues.push(issue);
}
var ParseStatus = class _ParseStatus {
  constructor() {
    this.value = "valid";
  }
  dirty() {
    if (this.value === "valid")
      this.value = "dirty";
  }
  abort() {
    if (this.value !== "aborted")
      this.value = "aborted";
  }
  static mergeArray(status, results) {
    const arrayValue = [];
    for (const s of results) {
      if (s.status === "aborted")
        return INVALID;
      if (s.status === "dirty")
        status.dirty();
      arrayValue.push(s.value);
    }
    return { status: status.value, value: arrayValue };
  }
  static async mergeObjectAsync(status, pairs) {
    const syncPairs = [];
    for (const pair of pairs) {
      const key = await pair.key;
      const value = await pair.value;
      syncPairs.push({
        key,
        value
      });
    }
    return _ParseStatus.mergeObjectSync(status, syncPairs);
  }
  static mergeObjectSync(status, pairs) {
    const finalObject = {};
    for (const pair of pairs) {
      const { key, value } = pair;
      if (key.status === "aborted")
        return INVALID;
      if (value.status === "aborted")
        return INVALID;
      if (key.status === "dirty")
        status.dirty();
      if (value.status === "dirty")
        status.dirty();
      if (key.value !== "__proto__" && (typeof value.value !== "undefined" || pair.alwaysSet)) {
        finalObject[key.value] = value.value;
      }
    }
    return { status: status.value, value: finalObject };
  }
};
var INVALID = Object.freeze({
  status: "aborted"
});
var DIRTY = (value) => ({ status: "dirty", value });
var OK = (value) => ({ status: "valid", value });
var isAborted = (x) => x.status === "aborted";
var isDirty = (x) => x.status === "dirty";
var isValid = (x) => x.status === "valid";
var isAsync = (x) => typeof Promise !== "undefined" && x instanceof Promise;

// ../../../opt/npm-tools/node_modules/zod/v3/helpers/errorUtil.js
var errorUtil;
(function(errorUtil2) {
  errorUtil2.errToObj = (message) => typeof message === "string" ? { message } : message || {};
  errorUtil2.toString = (message) => typeof message === "string" ? message : message?.message;
})(errorUtil || (errorUtil = {}));

// ../../../opt/npm-tools/node_modules/zod/v3/types.js
var ParseInputLazyPath = class {
  constructor(parent, value, path2, key) {
    this._cachedPath = [];
    this.parent = parent;
    this.data = value;
    this._path = path2;
    this._key = key;
  }
  get path() {
    if (!this._cachedPath.length) {
      if (Array.isArray(this._key)) {
        this._cachedPath.push(...this._path, ...this._key);
      } else {
        this._cachedPath.push(...this._path, this._key);
      }
    }
    return this._cachedPath;
  }
};
var handleResult = (ctx, result) => {
  if (isValid(result)) {
    return { success: true, data: result.value };
  } else {
    if (!ctx.common.issues.length) {
      throw new Error("Validation failed but no issues detected.");
    }
    return {
      success: false,
      get error() {
        if (this._error)
          return this._error;
        const error = new ZodError(ctx.common.issues);
        this._error = error;
        return this._error;
      }
    };
  }
};
function processCreateParams(params) {
  if (!params)
    return {};
  const { errorMap: errorMap2, invalid_type_error, required_error, description } = params;
  if (errorMap2 && (invalid_type_error || required_error)) {
    throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);
  }
  if (errorMap2)
    return { errorMap: errorMap2, description };
  const customMap = (iss, ctx) => {
    const { message } = params;
    if (iss.code === "invalid_enum_value") {
      return { message: message ?? ctx.defaultError };
    }
    if (typeof ctx.data === "undefined") {
      return { message: message ?? required_error ?? ctx.defaultError };
    }
    if (iss.code !== "invalid_type")
      return { message: ctx.defaultError };
    return { message: message ?? invalid_type_error ?? ctx.defaultError };
  };
  return { errorMap: customMap, description };
}
var ZodType = class {
  get description() {
    return this._def.description;
  }
  _getType(input) {
    return getParsedType(input.data);
  }
  _getOrReturnCtx(input, ctx) {
    return ctx || {
      common: input.parent.common,
      data: input.data,
      parsedType: getParsedType(input.data),
      schemaErrorMap: this._def.errorMap,
      path: input.path,
      parent: input.parent
    };
  }
  _processInputParams(input) {
    return {
      status: new ParseStatus(),
      ctx: {
        common: input.parent.common,
        data: input.data,
        parsedType: getParsedType(input.data),
        schemaErrorMap: this._def.errorMap,
        path: input.path,
        parent: input.parent
      }
    };
  }
  _parseSync(input) {
    const result = this._parse(input);
    if (isAsync(result)) {
      throw new Error("Synchronous parse encountered promise.");
    }
    return result;
  }
  _parseAsync(input) {
    const result = this._parse(input);
    return Promise.resolve(result);
  }
  parse(data, params) {
    const result = this.safeParse(data, params);
    if (result.success)
      return result.data;
    throw result.error;
  }
  safeParse(data, params) {
    const ctx = {
      common: {
        issues: [],
        async: params?.async ?? false,
        contextualErrorMap: params?.errorMap
      },
      path: params?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType(data)
    };
    const result = this._parseSync({ data, path: ctx.path, parent: ctx });
    return handleResult(ctx, result);
  }
  "~validate"(data) {
    const ctx = {
      common: {
        issues: [],
        async: !!this["~standard"].async
      },
      path: [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType(data)
    };
    if (!this["~standard"].async) {
      try {
        const result = this._parseSync({ data, path: [], parent: ctx });
        return isValid(result) ? {
          value: result.value
        } : {
          issues: ctx.common.issues
        };
      } catch (err) {
        if (err?.message?.toLowerCase()?.includes("encountered")) {
          this["~standard"].async = true;
        }
        ctx.common = {
          issues: [],
          async: true
        };
      }
    }
    return this._parseAsync({ data, path: [], parent: ctx }).then((result) => isValid(result) ? {
      value: result.value
    } : {
      issues: ctx.common.issues
    });
  }
  async parseAsync(data, params) {
    const result = await this.safeParseAsync(data, params);
    if (result.success)
      return result.data;
    throw result.error;
  }
  async safeParseAsync(data, params) {
    const ctx = {
      common: {
        issues: [],
        contextualErrorMap: params?.errorMap,
        async: true
      },
      path: params?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType(data)
    };
    const maybeAsyncResult = this._parse({ data, path: ctx.path, parent: ctx });
    const result = await (isAsync(maybeAsyncResult) ? maybeAsyncResult : Promise.resolve(maybeAsyncResult));
    return handleResult(ctx, result);
  }
  refine(check, message) {
    const getIssueProperties = (val) => {
      if (typeof message === "string" || typeof message === "undefined") {
        return { message };
      } else if (typeof message === "function") {
        return message(val);
      } else {
        return message;
      }
    };
    return this._refinement((val, ctx) => {
      const result = check(val);
      const setError = () => ctx.addIssue({
        code: ZodIssueCode.custom,
        ...getIssueProperties(val)
      });
      if (typeof Promise !== "undefined" && result instanceof Promise) {
        return result.then((data) => {
          if (!data) {
            setError();
            return false;
          } else {
            return true;
          }
        });
      }
      if (!result) {
        setError();
        return false;
      } else {
        return true;
      }
    });
  }
  refinement(check, refinementData) {
    return this._refinement((val, ctx) => {
      if (!check(val)) {
        ctx.addIssue(typeof refinementData === "function" ? refinementData(val, ctx) : refinementData);
        return false;
      } else {
        return true;
      }
    });
  }
  _refinement(refinement) {
    return new ZodEffects({
      schema: this,
      typeName: ZodFirstPartyTypeKind.ZodEffects,
      effect: { type: "refinement", refinement }
    });
  }
  superRefine(refinement) {
    return this._refinement(refinement);
  }
  constructor(def) {
    this.spa = this.safeParseAsync;
    this._def = def;
    this.parse = this.parse.bind(this);
    this.safeParse = this.safeParse.bind(this);
    this.parseAsync = this.parseAsync.bind(this);
    this.safeParseAsync = this.safeParseAsync.bind(this);
    this.spa = this.spa.bind(this);
    this.refine = this.refine.bind(this);
    this.refinement = this.refinement.bind(this);
    this.superRefine = this.superRefine.bind(this);
    this.optional = this.optional.bind(this);
    this.nullable = this.nullable.bind(this);
    this.nullish = this.nullish.bind(this);
    this.array = this.array.bind(this);
    this.promise = this.promise.bind(this);
    this.or = this.or.bind(this);
    this.and = this.and.bind(this);
    this.transform = this.transform.bind(this);
    this.brand = this.brand.bind(this);
    this.default = this.default.bind(this);
    this.catch = this.catch.bind(this);
    this.describe = this.describe.bind(this);
    this.pipe = this.pipe.bind(this);
    this.readonly = this.readonly.bind(this);
    this.isNullable = this.isNullable.bind(this);
    this.isOptional = this.isOptional.bind(this);
    this["~standard"] = {
      version: 1,
      vendor: "zod",
      validate: (data) => this["~validate"](data)
    };
  }
  optional() {
    return ZodOptional.create(this, this._def);
  }
  nullable() {
    return ZodNullable.create(this, this._def);
  }
  nullish() {
    return this.nullable().optional();
  }
  array() {
    return ZodArray.create(this);
  }
  promise() {
    return ZodPromise.create(this, this._def);
  }
  or(option) {
    return ZodUnion.create([this, option], this._def);
  }
  and(incoming) {
    return ZodIntersection.create(this, incoming, this._def);
  }
  transform(transform) {
    return new ZodEffects({
      ...processCreateParams(this._def),
      schema: this,
      typeName: ZodFirstPartyTypeKind.ZodEffects,
      effect: { type: "transform", transform }
    });
  }
  default(def) {
    const defaultValueFunc = typeof def === "function" ? def : () => def;
    return new ZodDefault({
      ...processCreateParams(this._def),
      innerType: this,
      defaultValue: defaultValueFunc,
      typeName: ZodFirstPartyTypeKind.ZodDefault
    });
  }
  brand() {
    return new ZodBranded({
      typeName: ZodFirstPartyTypeKind.ZodBranded,
      type: this,
      ...processCreateParams(this._def)
    });
  }
  catch(def) {
    const catchValueFunc = typeof def === "function" ? def : () => def;
    return new ZodCatch({
      ...processCreateParams(this._def),
      innerType: this,
      catchValue: catchValueFunc,
      typeName: ZodFirstPartyTypeKind.ZodCatch
    });
  }
  describe(description) {
    const This = this.constructor;
    return new This({
      ...this._def,
      description
    });
  }
  pipe(target) {
    return ZodPipeline.create(this, target);
  }
  readonly() {
    return ZodReadonly.create(this);
  }
  isOptional() {
    return this.safeParse(void 0).success;
  }
  isNullable() {
    return this.safeParse(null).success;
  }
};
var cuidRegex = /^c[^\s-]{8,}$/i;
var cuid2Regex = /^[0-9a-z]+$/;
var ulidRegex = /^[0-9A-HJKMNP-TV-Z]{26}$/i;
var uuidRegex = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i;
var nanoidRegex = /^[a-z0-9_-]{21}$/i;
var jwtRegex = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/;
var durationRegex = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/;
var emailRegex = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
var _emojiRegex = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`;
var emojiRegex;
var ipv4Regex = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var ipv4CidrRegex = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/;
var ipv6Regex = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/;
var ipv6CidrRegex = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var base64Regex = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/;
var base64urlRegex = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/;
var dateRegexSource = `((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))`;
var dateRegex = new RegExp(`^${dateRegexSource}$`);
function timeRegexSource(args) {
  let secondsRegexSource = `[0-5]\\d`;
  if (args.precision) {
    secondsRegexSource = `${secondsRegexSource}\\.\\d{${args.precision}}`;
  } else if (args.precision == null) {
    secondsRegexSource = `${secondsRegexSource}(\\.\\d+)?`;
  }
  const secondsQuantifier = args.precision ? "+" : "?";
  return `([01]\\d|2[0-3]):[0-5]\\d(:${secondsRegexSource})${secondsQuantifier}`;
}
function timeRegex(args) {
  return new RegExp(`^${timeRegexSource(args)}$`);
}
function datetimeRegex(args) {
  let regex = `${dateRegexSource}T${timeRegexSource(args)}`;
  const opts = [];
  opts.push(args.local ? `Z?` : `Z`);
  if (args.offset)
    opts.push(`([+-]\\d{2}:?\\d{2})`);
  regex = `${regex}(${opts.join("|")})`;
  return new RegExp(`^${regex}$`);
}
function isValidIP(ip, version) {
  if ((version === "v4" || !version) && ipv4Regex.test(ip)) {
    return true;
  }
  if ((version === "v6" || !version) && ipv6Regex.test(ip)) {
    return true;
  }
  return false;
}
function isValidJWT(jwt, alg) {
  if (!jwtRegex.test(jwt))
    return false;
  try {
    const [header] = jwt.split(".");
    if (!header)
      return false;
    const base64 = header.replace(/-/g, "+").replace(/_/g, "/").padEnd(header.length + (4 - header.length % 4) % 4, "=");
    const decoded = JSON.parse(atob(base64));
    if (typeof decoded !== "object" || decoded === null)
      return false;
    if ("typ" in decoded && decoded?.typ !== "JWT")
      return false;
    if (!decoded.alg)
      return false;
    if (alg && decoded.alg !== alg)
      return false;
    return true;
  } catch {
    return false;
  }
}
function isValidCidr(ip, version) {
  if ((version === "v4" || !version) && ipv4CidrRegex.test(ip)) {
    return true;
  }
  if ((version === "v6" || !version) && ipv6CidrRegex.test(ip)) {
    return true;
  }
  return false;
}
var ZodString = class _ZodString extends ZodType {
  _parse(input) {
    if (this._def.coerce) {
      input.data = String(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.string) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.string,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    const status = new ParseStatus();
    let ctx = void 0;
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        if (input.data.length < check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            minimum: check.value,
            type: "string",
            inclusive: true,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        if (input.data.length > check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            maximum: check.value,
            type: "string",
            inclusive: true,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "length") {
        const tooBig = input.data.length > check.value;
        const tooSmall = input.data.length < check.value;
        if (tooBig || tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          if (tooBig) {
            addIssueToContext(ctx, {
              code: ZodIssueCode.too_big,
              maximum: check.value,
              type: "string",
              inclusive: true,
              exact: true,
              message: check.message
            });
          } else if (tooSmall) {
            addIssueToContext(ctx, {
              code: ZodIssueCode.too_small,
              minimum: check.value,
              type: "string",
              inclusive: true,
              exact: true,
              message: check.message
            });
          }
          status.dirty();
        }
      } else if (check.kind === "email") {
        if (!emailRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "email",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "emoji") {
        if (!emojiRegex) {
          emojiRegex = new RegExp(_emojiRegex, "u");
        }
        if (!emojiRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "emoji",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "uuid") {
        if (!uuidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "uuid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "nanoid") {
        if (!nanoidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "nanoid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "cuid") {
        if (!cuidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cuid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "cuid2") {
        if (!cuid2Regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cuid2",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "ulid") {
        if (!ulidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "ulid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "url") {
        try {
          new URL(input.data);
        } catch {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "url",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "regex") {
        check.regex.lastIndex = 0;
        const testResult = check.regex.test(input.data);
        if (!testResult) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "regex",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "trim") {
        input.data = input.data.trim();
      } else if (check.kind === "includes") {
        if (!input.data.includes(check.value, check.position)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { includes: check.value, position: check.position },
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "toLowerCase") {
        input.data = input.data.toLowerCase();
      } else if (check.kind === "toUpperCase") {
        input.data = input.data.toUpperCase();
      } else if (check.kind === "startsWith") {
        if (!input.data.startsWith(check.value)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { startsWith: check.value },
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "endsWith") {
        if (!input.data.endsWith(check.value)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { endsWith: check.value },
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "datetime") {
        const regex = datetimeRegex(check);
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "datetime",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "date") {
        const regex = dateRegex;
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "date",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "time") {
        const regex = timeRegex(check);
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "time",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "duration") {
        if (!durationRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "duration",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "ip") {
        if (!isValidIP(input.data, check.version)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "ip",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "jwt") {
        if (!isValidJWT(input.data, check.alg)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "jwt",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "cidr") {
        if (!isValidCidr(input.data, check.version)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cidr",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "base64") {
        if (!base64Regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "base64",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "base64url") {
        if (!base64urlRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "base64url",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  _regex(regex, validation, message) {
    return this.refinement((data) => regex.test(data), {
      validation,
      code: ZodIssueCode.invalid_string,
      ...errorUtil.errToObj(message)
    });
  }
  _addCheck(check) {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  email(message) {
    return this._addCheck({ kind: "email", ...errorUtil.errToObj(message) });
  }
  url(message) {
    return this._addCheck({ kind: "url", ...errorUtil.errToObj(message) });
  }
  emoji(message) {
    return this._addCheck({ kind: "emoji", ...errorUtil.errToObj(message) });
  }
  uuid(message) {
    return this._addCheck({ kind: "uuid", ...errorUtil.errToObj(message) });
  }
  nanoid(message) {
    return this._addCheck({ kind: "nanoid", ...errorUtil.errToObj(message) });
  }
  cuid(message) {
    return this._addCheck({ kind: "cuid", ...errorUtil.errToObj(message) });
  }
  cuid2(message) {
    return this._addCheck({ kind: "cuid2", ...errorUtil.errToObj(message) });
  }
  ulid(message) {
    return this._addCheck({ kind: "ulid", ...errorUtil.errToObj(message) });
  }
  base64(message) {
    return this._addCheck({ kind: "base64", ...errorUtil.errToObj(message) });
  }
  base64url(message) {
    return this._addCheck({
      kind: "base64url",
      ...errorUtil.errToObj(message)
    });
  }
  jwt(options) {
    return this._addCheck({ kind: "jwt", ...errorUtil.errToObj(options) });
  }
  ip(options) {
    return this._addCheck({ kind: "ip", ...errorUtil.errToObj(options) });
  }
  cidr(options) {
    return this._addCheck({ kind: "cidr", ...errorUtil.errToObj(options) });
  }
  datetime(options) {
    if (typeof options === "string") {
      return this._addCheck({
        kind: "datetime",
        precision: null,
        offset: false,
        local: false,
        message: options
      });
    }
    return this._addCheck({
      kind: "datetime",
      precision: typeof options?.precision === "undefined" ? null : options?.precision,
      offset: options?.offset ?? false,
      local: options?.local ?? false,
      ...errorUtil.errToObj(options?.message)
    });
  }
  date(message) {
    return this._addCheck({ kind: "date", message });
  }
  time(options) {
    if (typeof options === "string") {
      return this._addCheck({
        kind: "time",
        precision: null,
        message: options
      });
    }
    return this._addCheck({
      kind: "time",
      precision: typeof options?.precision === "undefined" ? null : options?.precision,
      ...errorUtil.errToObj(options?.message)
    });
  }
  duration(message) {
    return this._addCheck({ kind: "duration", ...errorUtil.errToObj(message) });
  }
  regex(regex, message) {
    return this._addCheck({
      kind: "regex",
      regex,
      ...errorUtil.errToObj(message)
    });
  }
  includes(value, options) {
    return this._addCheck({
      kind: "includes",
      value,
      position: options?.position,
      ...errorUtil.errToObj(options?.message)
    });
  }
  startsWith(value, message) {
    return this._addCheck({
      kind: "startsWith",
      value,
      ...errorUtil.errToObj(message)
    });
  }
  endsWith(value, message) {
    return this._addCheck({
      kind: "endsWith",
      value,
      ...errorUtil.errToObj(message)
    });
  }
  min(minLength, message) {
    return this._addCheck({
      kind: "min",
      value: minLength,
      ...errorUtil.errToObj(message)
    });
  }
  max(maxLength, message) {
    return this._addCheck({
      kind: "max",
      value: maxLength,
      ...errorUtil.errToObj(message)
    });
  }
  length(len, message) {
    return this._addCheck({
      kind: "length",
      value: len,
      ...errorUtil.errToObj(message)
    });
  }
  /**
   * Equivalent to `.min(1)`
   */
  nonempty(message) {
    return this.min(1, errorUtil.errToObj(message));
  }
  trim() {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, { kind: "trim" }]
    });
  }
  toLowerCase() {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, { kind: "toLowerCase" }]
    });
  }
  toUpperCase() {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, { kind: "toUpperCase" }]
    });
  }
  get isDatetime() {
    return !!this._def.checks.find((ch) => ch.kind === "datetime");
  }
  get isDate() {
    return !!this._def.checks.find((ch) => ch.kind === "date");
  }
  get isTime() {
    return !!this._def.checks.find((ch) => ch.kind === "time");
  }
  get isDuration() {
    return !!this._def.checks.find((ch) => ch.kind === "duration");
  }
  get isEmail() {
    return !!this._def.checks.find((ch) => ch.kind === "email");
  }
  get isURL() {
    return !!this._def.checks.find((ch) => ch.kind === "url");
  }
  get isEmoji() {
    return !!this._def.checks.find((ch) => ch.kind === "emoji");
  }
  get isUUID() {
    return !!this._def.checks.find((ch) => ch.kind === "uuid");
  }
  get isNANOID() {
    return !!this._def.checks.find((ch) => ch.kind === "nanoid");
  }
  get isCUID() {
    return !!this._def.checks.find((ch) => ch.kind === "cuid");
  }
  get isCUID2() {
    return !!this._def.checks.find((ch) => ch.kind === "cuid2");
  }
  get isULID() {
    return !!this._def.checks.find((ch) => ch.kind === "ulid");
  }
  get isIP() {
    return !!this._def.checks.find((ch) => ch.kind === "ip");
  }
  get isCIDR() {
    return !!this._def.checks.find((ch) => ch.kind === "cidr");
  }
  get isBase64() {
    return !!this._def.checks.find((ch) => ch.kind === "base64");
  }
  get isBase64url() {
    return !!this._def.checks.find((ch) => ch.kind === "base64url");
  }
  get minLength() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min;
  }
  get maxLength() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max;
  }
};
ZodString.create = (params) => {
  return new ZodString({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodString,
    coerce: params?.coerce ?? false,
    ...processCreateParams(params)
  });
};
function floatSafeRemainder(val, step) {
  const valDecCount = (val.toString().split(".")[1] || "").length;
  const stepDecCount = (step.toString().split(".")[1] || "").length;
  const decCount = valDecCount > stepDecCount ? valDecCount : stepDecCount;
  const valInt = Number.parseInt(val.toFixed(decCount).replace(".", ""));
  const stepInt = Number.parseInt(step.toFixed(decCount).replace(".", ""));
  return valInt % stepInt / 10 ** decCount;
}
var ZodNumber = class _ZodNumber extends ZodType {
  constructor() {
    super(...arguments);
    this.min = this.gte;
    this.max = this.lte;
    this.step = this.multipleOf;
  }
  _parse(input) {
    if (this._def.coerce) {
      input.data = Number(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.number) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.number,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    let ctx = void 0;
    const status = new ParseStatus();
    for (const check of this._def.checks) {
      if (check.kind === "int") {
        if (!util.isInteger(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: "integer",
            received: "float",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "min") {
        const tooSmall = check.inclusive ? input.data < check.value : input.data <= check.value;
        if (tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            minimum: check.value,
            type: "number",
            inclusive: check.inclusive,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        const tooBig = check.inclusive ? input.data > check.value : input.data >= check.value;
        if (tooBig) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            maximum: check.value,
            type: "number",
            inclusive: check.inclusive,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "multipleOf") {
        if (floatSafeRemainder(input.data, check.value) !== 0) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_multiple_of,
            multipleOf: check.value,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "finite") {
        if (!Number.isFinite(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_finite,
            message: check.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  gte(value, message) {
    return this.setLimit("min", value, true, errorUtil.toString(message));
  }
  gt(value, message) {
    return this.setLimit("min", value, false, errorUtil.toString(message));
  }
  lte(value, message) {
    return this.setLimit("max", value, true, errorUtil.toString(message));
  }
  lt(value, message) {
    return this.setLimit("max", value, false, errorUtil.toString(message));
  }
  setLimit(kind, value, inclusive, message) {
    return new _ZodNumber({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind,
          value,
          inclusive,
          message: errorUtil.toString(message)
        }
      ]
    });
  }
  _addCheck(check) {
    return new _ZodNumber({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  int(message) {
    return this._addCheck({
      kind: "int",
      message: errorUtil.toString(message)
    });
  }
  positive(message) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  negative(message) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  nonpositive(message) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  nonnegative(message) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  multipleOf(value, message) {
    return this._addCheck({
      kind: "multipleOf",
      value,
      message: errorUtil.toString(message)
    });
  }
  finite(message) {
    return this._addCheck({
      kind: "finite",
      message: errorUtil.toString(message)
    });
  }
  safe(message) {
    return this._addCheck({
      kind: "min",
      inclusive: true,
      value: Number.MIN_SAFE_INTEGER,
      message: errorUtil.toString(message)
    })._addCheck({
      kind: "max",
      inclusive: true,
      value: Number.MAX_SAFE_INTEGER,
      message: errorUtil.toString(message)
    });
  }
  get minValue() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min;
  }
  get maxValue() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max;
  }
  get isInt() {
    return !!this._def.checks.find((ch) => ch.kind === "int" || ch.kind === "multipleOf" && util.isInteger(ch.value));
  }
  get isFinite() {
    let max = null;
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "finite" || ch.kind === "int" || ch.kind === "multipleOf") {
        return true;
      } else if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      } else if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return Number.isFinite(min) && Number.isFinite(max);
  }
};
ZodNumber.create = (params) => {
  return new ZodNumber({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodNumber,
    coerce: params?.coerce || false,
    ...processCreateParams(params)
  });
};
var ZodBigInt = class _ZodBigInt extends ZodType {
  constructor() {
    super(...arguments);
    this.min = this.gte;
    this.max = this.lte;
  }
  _parse(input) {
    if (this._def.coerce) {
      try {
        input.data = BigInt(input.data);
      } catch {
        return this._getInvalidInput(input);
      }
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.bigint) {
      return this._getInvalidInput(input);
    }
    let ctx = void 0;
    const status = new ParseStatus();
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        const tooSmall = check.inclusive ? input.data < check.value : input.data <= check.value;
        if (tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            type: "bigint",
            minimum: check.value,
            inclusive: check.inclusive,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        const tooBig = check.inclusive ? input.data > check.value : input.data >= check.value;
        if (tooBig) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            type: "bigint",
            maximum: check.value,
            inclusive: check.inclusive,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "multipleOf") {
        if (input.data % check.value !== BigInt(0)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_multiple_of,
            multipleOf: check.value,
            message: check.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  _getInvalidInput(input) {
    const ctx = this._getOrReturnCtx(input);
    addIssueToContext(ctx, {
      code: ZodIssueCode.invalid_type,
      expected: ZodParsedType.bigint,
      received: ctx.parsedType
    });
    return INVALID;
  }
  gte(value, message) {
    return this.setLimit("min", value, true, errorUtil.toString(message));
  }
  gt(value, message) {
    return this.setLimit("min", value, false, errorUtil.toString(message));
  }
  lte(value, message) {
    return this.setLimit("max", value, true, errorUtil.toString(message));
  }
  lt(value, message) {
    return this.setLimit("max", value, false, errorUtil.toString(message));
  }
  setLimit(kind, value, inclusive, message) {
    return new _ZodBigInt({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind,
          value,
          inclusive,
          message: errorUtil.toString(message)
        }
      ]
    });
  }
  _addCheck(check) {
    return new _ZodBigInt({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  positive(message) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  negative(message) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  nonpositive(message) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  nonnegative(message) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  multipleOf(value, message) {
    return this._addCheck({
      kind: "multipleOf",
      value,
      message: errorUtil.toString(message)
    });
  }
  get minValue() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min;
  }
  get maxValue() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max;
  }
};
ZodBigInt.create = (params) => {
  return new ZodBigInt({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodBigInt,
    coerce: params?.coerce ?? false,
    ...processCreateParams(params)
  });
};
var ZodBoolean = class extends ZodType {
  _parse(input) {
    if (this._def.coerce) {
      input.data = Boolean(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.boolean) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.boolean,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodBoolean.create = (params) => {
  return new ZodBoolean({
    typeName: ZodFirstPartyTypeKind.ZodBoolean,
    coerce: params?.coerce || false,
    ...processCreateParams(params)
  });
};
var ZodDate = class _ZodDate extends ZodType {
  _parse(input) {
    if (this._def.coerce) {
      input.data = new Date(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.date) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.date,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    if (Number.isNaN(input.data.getTime())) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_date
      });
      return INVALID;
    }
    const status = new ParseStatus();
    let ctx = void 0;
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        if (input.data.getTime() < check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            message: check.message,
            inclusive: true,
            exact: false,
            minimum: check.value,
            type: "date"
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        if (input.data.getTime() > check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            message: check.message,
            inclusive: true,
            exact: false,
            maximum: check.value,
            type: "date"
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return {
      status: status.value,
      value: new Date(input.data.getTime())
    };
  }
  _addCheck(check) {
    return new _ZodDate({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  min(minDate, message) {
    return this._addCheck({
      kind: "min",
      value: minDate.getTime(),
      message: errorUtil.toString(message)
    });
  }
  max(maxDate, message) {
    return this._addCheck({
      kind: "max",
      value: maxDate.getTime(),
      message: errorUtil.toString(message)
    });
  }
  get minDate() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min != null ? new Date(min) : null;
  }
  get maxDate() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max != null ? new Date(max) : null;
  }
};
ZodDate.create = (params) => {
  return new ZodDate({
    checks: [],
    coerce: params?.coerce || false,
    typeName: ZodFirstPartyTypeKind.ZodDate,
    ...processCreateParams(params)
  });
};
var ZodSymbol = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.symbol) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.symbol,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodSymbol.create = (params) => {
  return new ZodSymbol({
    typeName: ZodFirstPartyTypeKind.ZodSymbol,
    ...processCreateParams(params)
  });
};
var ZodUndefined = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.undefined) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.undefined,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodUndefined.create = (params) => {
  return new ZodUndefined({
    typeName: ZodFirstPartyTypeKind.ZodUndefined,
    ...processCreateParams(params)
  });
};
var ZodNull = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.null) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.null,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodNull.create = (params) => {
  return new ZodNull({
    typeName: ZodFirstPartyTypeKind.ZodNull,
    ...processCreateParams(params)
  });
};
var ZodAny = class extends ZodType {
  constructor() {
    super(...arguments);
    this._any = true;
  }
  _parse(input) {
    return OK(input.data);
  }
};
ZodAny.create = (params) => {
  return new ZodAny({
    typeName: ZodFirstPartyTypeKind.ZodAny,
    ...processCreateParams(params)
  });
};
var ZodUnknown = class extends ZodType {
  constructor() {
    super(...arguments);
    this._unknown = true;
  }
  _parse(input) {
    return OK(input.data);
  }
};
ZodUnknown.create = (params) => {
  return new ZodUnknown({
    typeName: ZodFirstPartyTypeKind.ZodUnknown,
    ...processCreateParams(params)
  });
};
var ZodNever = class extends ZodType {
  _parse(input) {
    const ctx = this._getOrReturnCtx(input);
    addIssueToContext(ctx, {
      code: ZodIssueCode.invalid_type,
      expected: ZodParsedType.never,
      received: ctx.parsedType
    });
    return INVALID;
  }
};
ZodNever.create = (params) => {
  return new ZodNever({
    typeName: ZodFirstPartyTypeKind.ZodNever,
    ...processCreateParams(params)
  });
};
var ZodVoid = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.undefined) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.void,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodVoid.create = (params) => {
  return new ZodVoid({
    typeName: ZodFirstPartyTypeKind.ZodVoid,
    ...processCreateParams(params)
  });
};
var ZodArray = class _ZodArray extends ZodType {
  _parse(input) {
    const { ctx, status } = this._processInputParams(input);
    const def = this._def;
    if (ctx.parsedType !== ZodParsedType.array) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.array,
        received: ctx.parsedType
      });
      return INVALID;
    }
    if (def.exactLength !== null) {
      const tooBig = ctx.data.length > def.exactLength.value;
      const tooSmall = ctx.data.length < def.exactLength.value;
      if (tooBig || tooSmall) {
        addIssueToContext(ctx, {
          code: tooBig ? ZodIssueCode.too_big : ZodIssueCode.too_small,
          minimum: tooSmall ? def.exactLength.value : void 0,
          maximum: tooBig ? def.exactLength.value : void 0,
          type: "array",
          inclusive: true,
          exact: true,
          message: def.exactLength.message
        });
        status.dirty();
      }
    }
    if (def.minLength !== null) {
      if (ctx.data.length < def.minLength.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_small,
          minimum: def.minLength.value,
          type: "array",
          inclusive: true,
          exact: false,
          message: def.minLength.message
        });
        status.dirty();
      }
    }
    if (def.maxLength !== null) {
      if (ctx.data.length > def.maxLength.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_big,
          maximum: def.maxLength.value,
          type: "array",
          inclusive: true,
          exact: false,
          message: def.maxLength.message
        });
        status.dirty();
      }
    }
    if (ctx.common.async) {
      return Promise.all([...ctx.data].map((item, i) => {
        return def.type._parseAsync(new ParseInputLazyPath(ctx, item, ctx.path, i));
      })).then((result2) => {
        return ParseStatus.mergeArray(status, result2);
      });
    }
    const result = [...ctx.data].map((item, i) => {
      return def.type._parseSync(new ParseInputLazyPath(ctx, item, ctx.path, i));
    });
    return ParseStatus.mergeArray(status, result);
  }
  get element() {
    return this._def.type;
  }
  min(minLength, message) {
    return new _ZodArray({
      ...this._def,
      minLength: { value: minLength, message: errorUtil.toString(message) }
    });
  }
  max(maxLength, message) {
    return new _ZodArray({
      ...this._def,
      maxLength: { value: maxLength, message: errorUtil.toString(message) }
    });
  }
  length(len, message) {
    return new _ZodArray({
      ...this._def,
      exactLength: { value: len, message: errorUtil.toString(message) }
    });
  }
  nonempty(message) {
    return this.min(1, message);
  }
};
ZodArray.create = (schema, params) => {
  return new ZodArray({
    type: schema,
    minLength: null,
    maxLength: null,
    exactLength: null,
    typeName: ZodFirstPartyTypeKind.ZodArray,
    ...processCreateParams(params)
  });
};
function deepPartialify(schema) {
  if (schema instanceof ZodObject) {
    const newShape = {};
    for (const key in schema.shape) {
      const fieldSchema = schema.shape[key];
      newShape[key] = ZodOptional.create(deepPartialify(fieldSchema));
    }
    return new ZodObject({
      ...schema._def,
      shape: () => newShape
    });
  } else if (schema instanceof ZodArray) {
    return new ZodArray({
      ...schema._def,
      type: deepPartialify(schema.element)
    });
  } else if (schema instanceof ZodOptional) {
    return ZodOptional.create(deepPartialify(schema.unwrap()));
  } else if (schema instanceof ZodNullable) {
    return ZodNullable.create(deepPartialify(schema.unwrap()));
  } else if (schema instanceof ZodTuple) {
    return ZodTuple.create(schema.items.map((item) => deepPartialify(item)));
  } else {
    return schema;
  }
}
var ZodObject = class _ZodObject extends ZodType {
  constructor() {
    super(...arguments);
    this._cached = null;
    this.nonstrict = this.passthrough;
    this.augment = this.extend;
  }
  _getCached() {
    if (this._cached !== null)
      return this._cached;
    const shape = this._def.shape();
    const keys = util.objectKeys(shape);
    this._cached = { shape, keys };
    return this._cached;
  }
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.object) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    const { status, ctx } = this._processInputParams(input);
    const { shape, keys: shapeKeys } = this._getCached();
    const extraKeys = [];
    if (!(this._def.catchall instanceof ZodNever && this._def.unknownKeys === "strip")) {
      for (const key in ctx.data) {
        if (!shapeKeys.includes(key)) {
          extraKeys.push(key);
        }
      }
    }
    const pairs = [];
    for (const key of shapeKeys) {
      const keyValidator = shape[key];
      const value = ctx.data[key];
      pairs.push({
        key: { status: "valid", value: key },
        value: keyValidator._parse(new ParseInputLazyPath(ctx, value, ctx.path, key)),
        alwaysSet: key in ctx.data
      });
    }
    if (this._def.catchall instanceof ZodNever) {
      const unknownKeys = this._def.unknownKeys;
      if (unknownKeys === "passthrough") {
        for (const key of extraKeys) {
          pairs.push({
            key: { status: "valid", value: key },
            value: { status: "valid", value: ctx.data[key] }
          });
        }
      } else if (unknownKeys === "strict") {
        if (extraKeys.length > 0) {
          addIssueToContext(ctx, {
            code: ZodIssueCode.unrecognized_keys,
            keys: extraKeys
          });
          status.dirty();
        }
      } else if (unknownKeys === "strip") {
      } else {
        throw new Error(`Internal ZodObject error: invalid unknownKeys value.`);
      }
    } else {
      const catchall = this._def.catchall;
      for (const key of extraKeys) {
        const value = ctx.data[key];
        pairs.push({
          key: { status: "valid", value: key },
          value: catchall._parse(
            new ParseInputLazyPath(ctx, value, ctx.path, key)
            //, ctx.child(key), value, getParsedType(value)
          ),
          alwaysSet: key in ctx.data
        });
      }
    }
    if (ctx.common.async) {
      return Promise.resolve().then(async () => {
        const syncPairs = [];
        for (const pair of pairs) {
          const key = await pair.key;
          const value = await pair.value;
          syncPairs.push({
            key,
            value,
            alwaysSet: pair.alwaysSet
          });
        }
        return syncPairs;
      }).then((syncPairs) => {
        return ParseStatus.mergeObjectSync(status, syncPairs);
      });
    } else {
      return ParseStatus.mergeObjectSync(status, pairs);
    }
  }
  get shape() {
    return this._def.shape();
  }
  strict(message) {
    errorUtil.errToObj;
    return new _ZodObject({
      ...this._def,
      unknownKeys: "strict",
      ...message !== void 0 ? {
        errorMap: (issue, ctx) => {
          const defaultError = this._def.errorMap?.(issue, ctx).message ?? ctx.defaultError;
          if (issue.code === "unrecognized_keys")
            return {
              message: errorUtil.errToObj(message).message ?? defaultError
            };
          return {
            message: defaultError
          };
        }
      } : {}
    });
  }
  strip() {
    return new _ZodObject({
      ...this._def,
      unknownKeys: "strip"
    });
  }
  passthrough() {
    return new _ZodObject({
      ...this._def,
      unknownKeys: "passthrough"
    });
  }
  // const AugmentFactory =
  //   <Def extends ZodObjectDef>(def: Def) =>
  //   <Augmentation extends ZodRawShape>(
  //     augmentation: Augmentation
  //   ): ZodObject<
  //     extendShape<ReturnType<Def["shape"]>, Augmentation>,
  //     Def["unknownKeys"],
  //     Def["catchall"]
  //   > => {
  //     return new ZodObject({
  //       ...def,
  //       shape: () => ({
  //         ...def.shape(),
  //         ...augmentation,
  //       }),
  //     }) as any;
  //   };
  extend(augmentation) {
    return new _ZodObject({
      ...this._def,
      shape: () => ({
        ...this._def.shape(),
        ...augmentation
      })
    });
  }
  /**
   * Prior to zod@1.0.12 there was a bug in the
   * inferred type of merged objects. Please
   * upgrade if you are experiencing issues.
   */
  merge(merging) {
    const merged = new _ZodObject({
      unknownKeys: merging._def.unknownKeys,
      catchall: merging._def.catchall,
      shape: () => ({
        ...this._def.shape(),
        ...merging._def.shape()
      }),
      typeName: ZodFirstPartyTypeKind.ZodObject
    });
    return merged;
  }
  // merge<
  //   Incoming extends AnyZodObject,
  //   Augmentation extends Incoming["shape"],
  //   NewOutput extends {
  //     [k in keyof Augmentation | keyof Output]: k extends keyof Augmentation
  //       ? Augmentation[k]["_output"]
  //       : k extends keyof Output
  //       ? Output[k]
  //       : never;
  //   },
  //   NewInput extends {
  //     [k in keyof Augmentation | keyof Input]: k extends keyof Augmentation
  //       ? Augmentation[k]["_input"]
  //       : k extends keyof Input
  //       ? Input[k]
  //       : never;
  //   }
  // >(
  //   merging: Incoming
  // ): ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"],
  //   NewOutput,
  //   NewInput
  // > {
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  setKey(key, schema) {
    return this.augment({ [key]: schema });
  }
  // merge<Incoming extends AnyZodObject>(
  //   merging: Incoming
  // ): //ZodObject<T & Incoming["_shape"], UnknownKeys, Catchall> = (merging) => {
  // ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"]
  // > {
  //   // const mergedShape = objectUtil.mergeShapes(
  //   //   this._def.shape(),
  //   //   merging._def.shape()
  //   // );
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  catchall(index) {
    return new _ZodObject({
      ...this._def,
      catchall: index
    });
  }
  pick(mask) {
    const shape = {};
    for (const key of util.objectKeys(mask)) {
      if (mask[key] && this.shape[key]) {
        shape[key] = this.shape[key];
      }
    }
    return new _ZodObject({
      ...this._def,
      shape: () => shape
    });
  }
  omit(mask) {
    const shape = {};
    for (const key of util.objectKeys(this.shape)) {
      if (!mask[key]) {
        shape[key] = this.shape[key];
      }
    }
    return new _ZodObject({
      ...this._def,
      shape: () => shape
    });
  }
  /**
   * @deprecated
   */
  deepPartial() {
    return deepPartialify(this);
  }
  partial(mask) {
    const newShape = {};
    for (const key of util.objectKeys(this.shape)) {
      const fieldSchema = this.shape[key];
      if (mask && !mask[key]) {
        newShape[key] = fieldSchema;
      } else {
        newShape[key] = fieldSchema.optional();
      }
    }
    return new _ZodObject({
      ...this._def,
      shape: () => newShape
    });
  }
  required(mask) {
    const newShape = {};
    for (const key of util.objectKeys(this.shape)) {
      if (mask && !mask[key]) {
        newShape[key] = this.shape[key];
      } else {
        const fieldSchema = this.shape[key];
        let newField = fieldSchema;
        while (newField instanceof ZodOptional) {
          newField = newField._def.innerType;
        }
        newShape[key] = newField;
      }
    }
    return new _ZodObject({
      ...this._def,
      shape: () => newShape
    });
  }
  keyof() {
    return createZodEnum(util.objectKeys(this.shape));
  }
};
ZodObject.create = (shape, params) => {
  return new ZodObject({
    shape: () => shape,
    unknownKeys: "strip",
    catchall: ZodNever.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
ZodObject.strictCreate = (shape, params) => {
  return new ZodObject({
    shape: () => shape,
    unknownKeys: "strict",
    catchall: ZodNever.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
ZodObject.lazycreate = (shape, params) => {
  return new ZodObject({
    shape,
    unknownKeys: "strip",
    catchall: ZodNever.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
var ZodUnion = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const options = this._def.options;
    function handleResults(results) {
      for (const result of results) {
        if (result.result.status === "valid") {
          return result.result;
        }
      }
      for (const result of results) {
        if (result.result.status === "dirty") {
          ctx.common.issues.push(...result.ctx.common.issues);
          return result.result;
        }
      }
      const unionErrors = results.map((result) => new ZodError(result.ctx.common.issues));
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union,
        unionErrors
      });
      return INVALID;
    }
    if (ctx.common.async) {
      return Promise.all(options.map(async (option) => {
        const childCtx = {
          ...ctx,
          common: {
            ...ctx.common,
            issues: []
          },
          parent: null
        };
        return {
          result: await option._parseAsync({
            data: ctx.data,
            path: ctx.path,
            parent: childCtx
          }),
          ctx: childCtx
        };
      })).then(handleResults);
    } else {
      let dirty = void 0;
      const issues = [];
      for (const option of options) {
        const childCtx = {
          ...ctx,
          common: {
            ...ctx.common,
            issues: []
          },
          parent: null
        };
        const result = option._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: childCtx
        });
        if (result.status === "valid") {
          return result;
        } else if (result.status === "dirty" && !dirty) {
          dirty = { result, ctx: childCtx };
        }
        if (childCtx.common.issues.length) {
          issues.push(childCtx.common.issues);
        }
      }
      if (dirty) {
        ctx.common.issues.push(...dirty.ctx.common.issues);
        return dirty.result;
      }
      const unionErrors = issues.map((issues2) => new ZodError(issues2));
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union,
        unionErrors
      });
      return INVALID;
    }
  }
  get options() {
    return this._def.options;
  }
};
ZodUnion.create = (types, params) => {
  return new ZodUnion({
    options: types,
    typeName: ZodFirstPartyTypeKind.ZodUnion,
    ...processCreateParams(params)
  });
};
var getDiscriminator = (type) => {
  if (type instanceof ZodLazy) {
    return getDiscriminator(type.schema);
  } else if (type instanceof ZodEffects) {
    return getDiscriminator(type.innerType());
  } else if (type instanceof ZodLiteral) {
    return [type.value];
  } else if (type instanceof ZodEnum) {
    return type.options;
  } else if (type instanceof ZodNativeEnum) {
    return util.objectValues(type.enum);
  } else if (type instanceof ZodDefault) {
    return getDiscriminator(type._def.innerType);
  } else if (type instanceof ZodUndefined) {
    return [void 0];
  } else if (type instanceof ZodNull) {
    return [null];
  } else if (type instanceof ZodOptional) {
    return [void 0, ...getDiscriminator(type.unwrap())];
  } else if (type instanceof ZodNullable) {
    return [null, ...getDiscriminator(type.unwrap())];
  } else if (type instanceof ZodBranded) {
    return getDiscriminator(type.unwrap());
  } else if (type instanceof ZodReadonly) {
    return getDiscriminator(type.unwrap());
  } else if (type instanceof ZodCatch) {
    return getDiscriminator(type._def.innerType);
  } else {
    return [];
  }
};
var ZodDiscriminatedUnion = class _ZodDiscriminatedUnion extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.object) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const discriminator = this.discriminator;
    const discriminatorValue = ctx.data[discriminator];
    const option = this.optionsMap.get(discriminatorValue);
    if (!option) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union_discriminator,
        options: Array.from(this.optionsMap.keys()),
        path: [discriminator]
      });
      return INVALID;
    }
    if (ctx.common.async) {
      return option._parseAsync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
    } else {
      return option._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
    }
  }
  get discriminator() {
    return this._def.discriminator;
  }
  get options() {
    return this._def.options;
  }
  get optionsMap() {
    return this._def.optionsMap;
  }
  /**
   * The constructor of the discriminated union schema. Its behaviour is very similar to that of the normal z.union() constructor.
   * However, it only allows a union of objects, all of which need to share a discriminator property. This property must
   * have a different value for each object in the union.
   * @param discriminator the name of the discriminator property
   * @param types an array of object schemas
   * @param params
   */
  static create(discriminator, options, params) {
    const optionsMap = /* @__PURE__ */ new Map();
    for (const type of options) {
      const discriminatorValues = getDiscriminator(type.shape[discriminator]);
      if (!discriminatorValues.length) {
        throw new Error(`A discriminator value for key \`${discriminator}\` could not be extracted from all schema options`);
      }
      for (const value of discriminatorValues) {
        if (optionsMap.has(value)) {
          throw new Error(`Discriminator property ${String(discriminator)} has duplicate value ${String(value)}`);
        }
        optionsMap.set(value, type);
      }
    }
    return new _ZodDiscriminatedUnion({
      typeName: ZodFirstPartyTypeKind.ZodDiscriminatedUnion,
      discriminator,
      options,
      optionsMap,
      ...processCreateParams(params)
    });
  }
};
function mergeValues(a, b) {
  const aType = getParsedType(a);
  const bType = getParsedType(b);
  if (a === b) {
    return { valid: true, data: a };
  } else if (aType === ZodParsedType.object && bType === ZodParsedType.object) {
    const bKeys = util.objectKeys(b);
    const sharedKeys = util.objectKeys(a).filter((key) => bKeys.indexOf(key) !== -1);
    const newObj = { ...a, ...b };
    for (const key of sharedKeys) {
      const sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid) {
        return { valid: false };
      }
      newObj[key] = sharedValue.data;
    }
    return { valid: true, data: newObj };
  } else if (aType === ZodParsedType.array && bType === ZodParsedType.array) {
    if (a.length !== b.length) {
      return { valid: false };
    }
    const newArray = [];
    for (let index = 0; index < a.length; index++) {
      const itemA = a[index];
      const itemB = b[index];
      const sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid) {
        return { valid: false };
      }
      newArray.push(sharedValue.data);
    }
    return { valid: true, data: newArray };
  } else if (aType === ZodParsedType.date && bType === ZodParsedType.date && +a === +b) {
    return { valid: true, data: a };
  } else {
    return { valid: false };
  }
}
var ZodIntersection = class extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    const handleParsed = (parsedLeft, parsedRight) => {
      if (isAborted(parsedLeft) || isAborted(parsedRight)) {
        return INVALID;
      }
      const merged = mergeValues(parsedLeft.value, parsedRight.value);
      if (!merged.valid) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.invalid_intersection_types
        });
        return INVALID;
      }
      if (isDirty(parsedLeft) || isDirty(parsedRight)) {
        status.dirty();
      }
      return { status: status.value, value: merged.data };
    };
    if (ctx.common.async) {
      return Promise.all([
        this._def.left._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        }),
        this._def.right._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        })
      ]).then(([left, right]) => handleParsed(left, right));
    } else {
      return handleParsed(this._def.left._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      }), this._def.right._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      }));
    }
  }
};
ZodIntersection.create = (left, right, params) => {
  return new ZodIntersection({
    left,
    right,
    typeName: ZodFirstPartyTypeKind.ZodIntersection,
    ...processCreateParams(params)
  });
};
var ZodTuple = class _ZodTuple extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.array) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.array,
        received: ctx.parsedType
      });
      return INVALID;
    }
    if (ctx.data.length < this._def.items.length) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.too_small,
        minimum: this._def.items.length,
        inclusive: true,
        exact: false,
        type: "array"
      });
      return INVALID;
    }
    const rest = this._def.rest;
    if (!rest && ctx.data.length > this._def.items.length) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.too_big,
        maximum: this._def.items.length,
        inclusive: true,
        exact: false,
        type: "array"
      });
      status.dirty();
    }
    const items = [...ctx.data].map((item, itemIndex) => {
      const schema = this._def.items[itemIndex] || this._def.rest;
      if (!schema)
        return null;
      return schema._parse(new ParseInputLazyPath(ctx, item, ctx.path, itemIndex));
    }).filter((x) => !!x);
    if (ctx.common.async) {
      return Promise.all(items).then((results) => {
        return ParseStatus.mergeArray(status, results);
      });
    } else {
      return ParseStatus.mergeArray(status, items);
    }
  }
  get items() {
    return this._def.items;
  }
  rest(rest) {
    return new _ZodTuple({
      ...this._def,
      rest
    });
  }
};
ZodTuple.create = (schemas, params) => {
  if (!Array.isArray(schemas)) {
    throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
  }
  return new ZodTuple({
    items: schemas,
    typeName: ZodFirstPartyTypeKind.ZodTuple,
    rest: null,
    ...processCreateParams(params)
  });
};
var ZodRecord = class _ZodRecord extends ZodType {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.object) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const pairs = [];
    const keyType = this._def.keyType;
    const valueType = this._def.valueType;
    for (const key in ctx.data) {
      pairs.push({
        key: keyType._parse(new ParseInputLazyPath(ctx, key, ctx.path, key)),
        value: valueType._parse(new ParseInputLazyPath(ctx, ctx.data[key], ctx.path, key)),
        alwaysSet: key in ctx.data
      });
    }
    if (ctx.common.async) {
      return ParseStatus.mergeObjectAsync(status, pairs);
    } else {
      return ParseStatus.mergeObjectSync(status, pairs);
    }
  }
  get element() {
    return this._def.valueType;
  }
  static create(first, second, third) {
    if (second instanceof ZodType) {
      return new _ZodRecord({
        keyType: first,
        valueType: second,
        typeName: ZodFirstPartyTypeKind.ZodRecord,
        ...processCreateParams(third)
      });
    }
    return new _ZodRecord({
      keyType: ZodString.create(),
      valueType: first,
      typeName: ZodFirstPartyTypeKind.ZodRecord,
      ...processCreateParams(second)
    });
  }
};
var ZodMap = class extends ZodType {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.map) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.map,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const keyType = this._def.keyType;
    const valueType = this._def.valueType;
    const pairs = [...ctx.data.entries()].map(([key, value], index) => {
      return {
        key: keyType._parse(new ParseInputLazyPath(ctx, key, ctx.path, [index, "key"])),
        value: valueType._parse(new ParseInputLazyPath(ctx, value, ctx.path, [index, "value"]))
      };
    });
    if (ctx.common.async) {
      const finalMap = /* @__PURE__ */ new Map();
      return Promise.resolve().then(async () => {
        for (const pair of pairs) {
          const key = await pair.key;
          const value = await pair.value;
          if (key.status === "aborted" || value.status === "aborted") {
            return INVALID;
          }
          if (key.status === "dirty" || value.status === "dirty") {
            status.dirty();
          }
          finalMap.set(key.value, value.value);
        }
        return { status: status.value, value: finalMap };
      });
    } else {
      const finalMap = /* @__PURE__ */ new Map();
      for (const pair of pairs) {
        const key = pair.key;
        const value = pair.value;
        if (key.status === "aborted" || value.status === "aborted") {
          return INVALID;
        }
        if (key.status === "dirty" || value.status === "dirty") {
          status.dirty();
        }
        finalMap.set(key.value, value.value);
      }
      return { status: status.value, value: finalMap };
    }
  }
};
ZodMap.create = (keyType, valueType, params) => {
  return new ZodMap({
    valueType,
    keyType,
    typeName: ZodFirstPartyTypeKind.ZodMap,
    ...processCreateParams(params)
  });
};
var ZodSet = class _ZodSet extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.set) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.set,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const def = this._def;
    if (def.minSize !== null) {
      if (ctx.data.size < def.minSize.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_small,
          minimum: def.minSize.value,
          type: "set",
          inclusive: true,
          exact: false,
          message: def.minSize.message
        });
        status.dirty();
      }
    }
    if (def.maxSize !== null) {
      if (ctx.data.size > def.maxSize.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_big,
          maximum: def.maxSize.value,
          type: "set",
          inclusive: true,
          exact: false,
          message: def.maxSize.message
        });
        status.dirty();
      }
    }
    const valueType = this._def.valueType;
    function finalizeSet(elements2) {
      const parsedSet = /* @__PURE__ */ new Set();
      for (const element of elements2) {
        if (element.status === "aborted")
          return INVALID;
        if (element.status === "dirty")
          status.dirty();
        parsedSet.add(element.value);
      }
      return { status: status.value, value: parsedSet };
    }
    const elements = [...ctx.data.values()].map((item, i) => valueType._parse(new ParseInputLazyPath(ctx, item, ctx.path, i)));
    if (ctx.common.async) {
      return Promise.all(elements).then((elements2) => finalizeSet(elements2));
    } else {
      return finalizeSet(elements);
    }
  }
  min(minSize, message) {
    return new _ZodSet({
      ...this._def,
      minSize: { value: minSize, message: errorUtil.toString(message) }
    });
  }
  max(maxSize, message) {
    return new _ZodSet({
      ...this._def,
      maxSize: { value: maxSize, message: errorUtil.toString(message) }
    });
  }
  size(size, message) {
    return this.min(size, message).max(size, message);
  }
  nonempty(message) {
    return this.min(1, message);
  }
};
ZodSet.create = (valueType, params) => {
  return new ZodSet({
    valueType,
    minSize: null,
    maxSize: null,
    typeName: ZodFirstPartyTypeKind.ZodSet,
    ...processCreateParams(params)
  });
};
var ZodFunction = class _ZodFunction extends ZodType {
  constructor() {
    super(...arguments);
    this.validate = this.implement;
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.function) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.function,
        received: ctx.parsedType
      });
      return INVALID;
    }
    function makeArgsIssue(args, error) {
      return makeIssue({
        data: args,
        path: ctx.path,
        errorMaps: [ctx.common.contextualErrorMap, ctx.schemaErrorMap, getErrorMap(), en_default].filter((x) => !!x),
        issueData: {
          code: ZodIssueCode.invalid_arguments,
          argumentsError: error
        }
      });
    }
    function makeReturnsIssue(returns, error) {
      return makeIssue({
        data: returns,
        path: ctx.path,
        errorMaps: [ctx.common.contextualErrorMap, ctx.schemaErrorMap, getErrorMap(), en_default].filter((x) => !!x),
        issueData: {
          code: ZodIssueCode.invalid_return_type,
          returnTypeError: error
        }
      });
    }
    const params = { errorMap: ctx.common.contextualErrorMap };
    const fn = ctx.data;
    if (this._def.returns instanceof ZodPromise) {
      const me = this;
      return OK(async function(...args) {
        const error = new ZodError([]);
        const parsedArgs = await me._def.args.parseAsync(args, params).catch((e) => {
          error.addIssue(makeArgsIssue(args, e));
          throw error;
        });
        const result = await Reflect.apply(fn, this, parsedArgs);
        const parsedReturns = await me._def.returns._def.type.parseAsync(result, params).catch((e) => {
          error.addIssue(makeReturnsIssue(result, e));
          throw error;
        });
        return parsedReturns;
      });
    } else {
      const me = this;
      return OK(function(...args) {
        const parsedArgs = me._def.args.safeParse(args, params);
        if (!parsedArgs.success) {
          throw new ZodError([makeArgsIssue(args, parsedArgs.error)]);
        }
        const result = Reflect.apply(fn, this, parsedArgs.data);
        const parsedReturns = me._def.returns.safeParse(result, params);
        if (!parsedReturns.success) {
          throw new ZodError([makeReturnsIssue(result, parsedReturns.error)]);
        }
        return parsedReturns.data;
      });
    }
  }
  parameters() {
    return this._def.args;
  }
  returnType() {
    return this._def.returns;
  }
  args(...items) {
    return new _ZodFunction({
      ...this._def,
      args: ZodTuple.create(items).rest(ZodUnknown.create())
    });
  }
  returns(returnType) {
    return new _ZodFunction({
      ...this._def,
      returns: returnType
    });
  }
  implement(func) {
    const validatedFunc = this.parse(func);
    return validatedFunc;
  }
  strictImplement(func) {
    const validatedFunc = this.parse(func);
    return validatedFunc;
  }
  static create(args, returns, params) {
    return new _ZodFunction({
      args: args ? args : ZodTuple.create([]).rest(ZodUnknown.create()),
      returns: returns || ZodUnknown.create(),
      typeName: ZodFirstPartyTypeKind.ZodFunction,
      ...processCreateParams(params)
    });
  }
};
var ZodLazy = class extends ZodType {
  get schema() {
    return this._def.getter();
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const lazySchema = this._def.getter();
    return lazySchema._parse({ data: ctx.data, path: ctx.path, parent: ctx });
  }
};
ZodLazy.create = (getter, params) => {
  return new ZodLazy({
    getter,
    typeName: ZodFirstPartyTypeKind.ZodLazy,
    ...processCreateParams(params)
  });
};
var ZodLiteral = class extends ZodType {
  _parse(input) {
    if (input.data !== this._def.value) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_literal,
        expected: this._def.value
      });
      return INVALID;
    }
    return { status: "valid", value: input.data };
  }
  get value() {
    return this._def.value;
  }
};
ZodLiteral.create = (value, params) => {
  return new ZodLiteral({
    value,
    typeName: ZodFirstPartyTypeKind.ZodLiteral,
    ...processCreateParams(params)
  });
};
function createZodEnum(values, params) {
  return new ZodEnum({
    values,
    typeName: ZodFirstPartyTypeKind.ZodEnum,
    ...processCreateParams(params)
  });
}
var ZodEnum = class _ZodEnum extends ZodType {
  _parse(input) {
    if (typeof input.data !== "string") {
      const ctx = this._getOrReturnCtx(input);
      const expectedValues = this._def.values;
      addIssueToContext(ctx, {
        expected: util.joinValues(expectedValues),
        received: ctx.parsedType,
        code: ZodIssueCode.invalid_type
      });
      return INVALID;
    }
    if (!this._cache) {
      this._cache = new Set(this._def.values);
    }
    if (!this._cache.has(input.data)) {
      const ctx = this._getOrReturnCtx(input);
      const expectedValues = this._def.values;
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_enum_value,
        options: expectedValues
      });
      return INVALID;
    }
    return OK(input.data);
  }
  get options() {
    return this._def.values;
  }
  get enum() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  get Values() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  get Enum() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  extract(values, newDef = this._def) {
    return _ZodEnum.create(values, {
      ...this._def,
      ...newDef
    });
  }
  exclude(values, newDef = this._def) {
    return _ZodEnum.create(this.options.filter((opt) => !values.includes(opt)), {
      ...this._def,
      ...newDef
    });
  }
};
ZodEnum.create = createZodEnum;
var ZodNativeEnum = class extends ZodType {
  _parse(input) {
    const nativeEnumValues = util.getValidEnumValues(this._def.values);
    const ctx = this._getOrReturnCtx(input);
    if (ctx.parsedType !== ZodParsedType.string && ctx.parsedType !== ZodParsedType.number) {
      const expectedValues = util.objectValues(nativeEnumValues);
      addIssueToContext(ctx, {
        expected: util.joinValues(expectedValues),
        received: ctx.parsedType,
        code: ZodIssueCode.invalid_type
      });
      return INVALID;
    }
    if (!this._cache) {
      this._cache = new Set(util.getValidEnumValues(this._def.values));
    }
    if (!this._cache.has(input.data)) {
      const expectedValues = util.objectValues(nativeEnumValues);
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_enum_value,
        options: expectedValues
      });
      return INVALID;
    }
    return OK(input.data);
  }
  get enum() {
    return this._def.values;
  }
};
ZodNativeEnum.create = (values, params) => {
  return new ZodNativeEnum({
    values,
    typeName: ZodFirstPartyTypeKind.ZodNativeEnum,
    ...processCreateParams(params)
  });
};
var ZodPromise = class extends ZodType {
  unwrap() {
    return this._def.type;
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.promise && ctx.common.async === false) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.promise,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const promisified = ctx.parsedType === ZodParsedType.promise ? ctx.data : Promise.resolve(ctx.data);
    return OK(promisified.then((data) => {
      return this._def.type.parseAsync(data, {
        path: ctx.path,
        errorMap: ctx.common.contextualErrorMap
      });
    }));
  }
};
ZodPromise.create = (schema, params) => {
  return new ZodPromise({
    type: schema,
    typeName: ZodFirstPartyTypeKind.ZodPromise,
    ...processCreateParams(params)
  });
};
var ZodEffects = class extends ZodType {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === ZodFirstPartyTypeKind.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    const effect = this._def.effect || null;
    const checkCtx = {
      addIssue: (arg) => {
        addIssueToContext(ctx, arg);
        if (arg.fatal) {
          status.abort();
        } else {
          status.dirty();
        }
      },
      get path() {
        return ctx.path;
      }
    };
    checkCtx.addIssue = checkCtx.addIssue.bind(checkCtx);
    if (effect.type === "preprocess") {
      const processed = effect.transform(ctx.data, checkCtx);
      if (ctx.common.async) {
        return Promise.resolve(processed).then(async (processed2) => {
          if (status.value === "aborted")
            return INVALID;
          const result = await this._def.schema._parseAsync({
            data: processed2,
            path: ctx.path,
            parent: ctx
          });
          if (result.status === "aborted")
            return INVALID;
          if (result.status === "dirty")
            return DIRTY(result.value);
          if (status.value === "dirty")
            return DIRTY(result.value);
          return result;
        });
      } else {
        if (status.value === "aborted")
          return INVALID;
        const result = this._def.schema._parseSync({
          data: processed,
          path: ctx.path,
          parent: ctx
        });
        if (result.status === "aborted")
          return INVALID;
        if (result.status === "dirty")
          return DIRTY(result.value);
        if (status.value === "dirty")
          return DIRTY(result.value);
        return result;
      }
    }
    if (effect.type === "refinement") {
      const executeRefinement = (acc) => {
        const result = effect.refinement(acc, checkCtx);
        if (ctx.common.async) {
          return Promise.resolve(result);
        }
        if (result instanceof Promise) {
          throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
        }
        return acc;
      };
      if (ctx.common.async === false) {
        const inner = this._def.schema._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (inner.status === "aborted")
          return INVALID;
        if (inner.status === "dirty")
          status.dirty();
        executeRefinement(inner.value);
        return { status: status.value, value: inner.value };
      } else {
        return this._def.schema._parseAsync({ data: ctx.data, path: ctx.path, parent: ctx }).then((inner) => {
          if (inner.status === "aborted")
            return INVALID;
          if (inner.status === "dirty")
            status.dirty();
          return executeRefinement(inner.value).then(() => {
            return { status: status.value, value: inner.value };
          });
        });
      }
    }
    if (effect.type === "transform") {
      if (ctx.common.async === false) {
        const base = this._def.schema._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (!isValid(base))
          return INVALID;
        const result = effect.transform(base.value, checkCtx);
        if (result instanceof Promise) {
          throw new Error(`Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.`);
        }
        return { status: status.value, value: result };
      } else {
        return this._def.schema._parseAsync({ data: ctx.data, path: ctx.path, parent: ctx }).then((base) => {
          if (!isValid(base))
            return INVALID;
          return Promise.resolve(effect.transform(base.value, checkCtx)).then((result) => ({
            status: status.value,
            value: result
          }));
        });
      }
    }
    util.assertNever(effect);
  }
};
ZodEffects.create = (schema, effect, params) => {
  return new ZodEffects({
    schema,
    typeName: ZodFirstPartyTypeKind.ZodEffects,
    effect,
    ...processCreateParams(params)
  });
};
ZodEffects.createWithPreprocess = (preprocess, schema, params) => {
  return new ZodEffects({
    schema,
    effect: { type: "preprocess", transform: preprocess },
    typeName: ZodFirstPartyTypeKind.ZodEffects,
    ...processCreateParams(params)
  });
};
var ZodOptional = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType === ZodParsedType.undefined) {
      return OK(void 0);
    }
    return this._def.innerType._parse(input);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodOptional.create = (type, params) => {
  return new ZodOptional({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodOptional,
    ...processCreateParams(params)
  });
};
var ZodNullable = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType === ZodParsedType.null) {
      return OK(null);
    }
    return this._def.innerType._parse(input);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodNullable.create = (type, params) => {
  return new ZodNullable({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodNullable,
    ...processCreateParams(params)
  });
};
var ZodDefault = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    let data = ctx.data;
    if (ctx.parsedType === ZodParsedType.undefined) {
      data = this._def.defaultValue();
    }
    return this._def.innerType._parse({
      data,
      path: ctx.path,
      parent: ctx
    });
  }
  removeDefault() {
    return this._def.innerType;
  }
};
ZodDefault.create = (type, params) => {
  return new ZodDefault({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodDefault,
    defaultValue: typeof params.default === "function" ? params.default : () => params.default,
    ...processCreateParams(params)
  });
};
var ZodCatch = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const newCtx = {
      ...ctx,
      common: {
        ...ctx.common,
        issues: []
      }
    };
    const result = this._def.innerType._parse({
      data: newCtx.data,
      path: newCtx.path,
      parent: {
        ...newCtx
      }
    });
    if (isAsync(result)) {
      return result.then((result2) => {
        return {
          status: "valid",
          value: result2.status === "valid" ? result2.value : this._def.catchValue({
            get error() {
              return new ZodError(newCtx.common.issues);
            },
            input: newCtx.data
          })
        };
      });
    } else {
      return {
        status: "valid",
        value: result.status === "valid" ? result.value : this._def.catchValue({
          get error() {
            return new ZodError(newCtx.common.issues);
          },
          input: newCtx.data
        })
      };
    }
  }
  removeCatch() {
    return this._def.innerType;
  }
};
ZodCatch.create = (type, params) => {
  return new ZodCatch({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodCatch,
    catchValue: typeof params.catch === "function" ? params.catch : () => params.catch,
    ...processCreateParams(params)
  });
};
var ZodNaN = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.nan) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.nan,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return { status: "valid", value: input.data };
  }
};
ZodNaN.create = (params) => {
  return new ZodNaN({
    typeName: ZodFirstPartyTypeKind.ZodNaN,
    ...processCreateParams(params)
  });
};
var BRAND = /* @__PURE__ */ Symbol("zod_brand");
var ZodBranded = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const data = ctx.data;
    return this._def.type._parse({
      data,
      path: ctx.path,
      parent: ctx
    });
  }
  unwrap() {
    return this._def.type;
  }
};
var ZodPipeline = class _ZodPipeline extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.common.async) {
      const handleAsync = async () => {
        const inResult = await this._def.in._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (inResult.status === "aborted")
          return INVALID;
        if (inResult.status === "dirty") {
          status.dirty();
          return DIRTY(inResult.value);
        } else {
          return this._def.out._parseAsync({
            data: inResult.value,
            path: ctx.path,
            parent: ctx
          });
        }
      };
      return handleAsync();
    } else {
      const inResult = this._def.in._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
      if (inResult.status === "aborted")
        return INVALID;
      if (inResult.status === "dirty") {
        status.dirty();
        return {
          status: "dirty",
          value: inResult.value
        };
      } else {
        return this._def.out._parseSync({
          data: inResult.value,
          path: ctx.path,
          parent: ctx
        });
      }
    }
  }
  static create(a, b) {
    return new _ZodPipeline({
      in: a,
      out: b,
      typeName: ZodFirstPartyTypeKind.ZodPipeline
    });
  }
};
var ZodReadonly = class extends ZodType {
  _parse(input) {
    const result = this._def.innerType._parse(input);
    const freeze = (data) => {
      if (isValid(data)) {
        data.value = Object.freeze(data.value);
      }
      return data;
    };
    return isAsync(result) ? result.then((data) => freeze(data)) : freeze(result);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodReadonly.create = (type, params) => {
  return new ZodReadonly({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodReadonly,
    ...processCreateParams(params)
  });
};
function cleanParams(params, data) {
  const p = typeof params === "function" ? params(data) : typeof params === "string" ? { message: params } : params;
  const p2 = typeof p === "string" ? { message: p } : p;
  return p2;
}
function custom(check, _params = {}, fatal) {
  if (check)
    return ZodAny.create().superRefine((data, ctx) => {
      const r2 = check(data);
      if (r2 instanceof Promise) {
        return r2.then((r3) => {
          if (!r3) {
            const params = cleanParams(_params, data);
            const _fatal = params.fatal ?? fatal ?? true;
            ctx.addIssue({ code: "custom", ...params, fatal: _fatal });
          }
        });
      }
      if (!r2) {
        const params = cleanParams(_params, data);
        const _fatal = params.fatal ?? fatal ?? true;
        ctx.addIssue({ code: "custom", ...params, fatal: _fatal });
      }
      return;
    });
  return ZodAny.create();
}
var late = {
  object: ZodObject.lazycreate
};
var ZodFirstPartyTypeKind;
(function(ZodFirstPartyTypeKind2) {
  ZodFirstPartyTypeKind2["ZodString"] = "ZodString";
  ZodFirstPartyTypeKind2["ZodNumber"] = "ZodNumber";
  ZodFirstPartyTypeKind2["ZodNaN"] = "ZodNaN";
  ZodFirstPartyTypeKind2["ZodBigInt"] = "ZodBigInt";
  ZodFirstPartyTypeKind2["ZodBoolean"] = "ZodBoolean";
  ZodFirstPartyTypeKind2["ZodDate"] = "ZodDate";
  ZodFirstPartyTypeKind2["ZodSymbol"] = "ZodSymbol";
  ZodFirstPartyTypeKind2["ZodUndefined"] = "ZodUndefined";
  ZodFirstPartyTypeKind2["ZodNull"] = "ZodNull";
  ZodFirstPartyTypeKind2["ZodAny"] = "ZodAny";
  ZodFirstPartyTypeKind2["ZodUnknown"] = "ZodUnknown";
  ZodFirstPartyTypeKind2["ZodNever"] = "ZodNever";
  ZodFirstPartyTypeKind2["ZodVoid"] = "ZodVoid";
  ZodFirstPartyTypeKind2["ZodArray"] = "ZodArray";
  ZodFirstPartyTypeKind2["ZodObject"] = "ZodObject";
  ZodFirstPartyTypeKind2["ZodUnion"] = "ZodUnion";
  ZodFirstPartyTypeKind2["ZodDiscriminatedUnion"] = "ZodDiscriminatedUnion";
  ZodFirstPartyTypeKind2["ZodIntersection"] = "ZodIntersection";
  ZodFirstPartyTypeKind2["ZodTuple"] = "ZodTuple";
  ZodFirstPartyTypeKind2["ZodRecord"] = "ZodRecord";
  ZodFirstPartyTypeKind2["ZodMap"] = "ZodMap";
  ZodFirstPartyTypeKind2["ZodSet"] = "ZodSet";
  ZodFirstPartyTypeKind2["ZodFunction"] = "ZodFunction";
  ZodFirstPartyTypeKind2["ZodLazy"] = "ZodLazy";
  ZodFirstPartyTypeKind2["ZodLiteral"] = "ZodLiteral";
  ZodFirstPartyTypeKind2["ZodEnum"] = "ZodEnum";
  ZodFirstPartyTypeKind2["ZodEffects"] = "ZodEffects";
  ZodFirstPartyTypeKind2["ZodNativeEnum"] = "ZodNativeEnum";
  ZodFirstPartyTypeKind2["ZodOptional"] = "ZodOptional";
  ZodFirstPartyTypeKind2["ZodNullable"] = "ZodNullable";
  ZodFirstPartyTypeKind2["ZodDefault"] = "ZodDefault";
  ZodFirstPartyTypeKind2["ZodCatch"] = "ZodCatch";
  ZodFirstPartyTypeKind2["ZodPromise"] = "ZodPromise";
  ZodFirstPartyTypeKind2["ZodBranded"] = "ZodBranded";
  ZodFirstPartyTypeKind2["ZodPipeline"] = "ZodPipeline";
  ZodFirstPartyTypeKind2["ZodReadonly"] = "ZodReadonly";
})(ZodFirstPartyTypeKind || (ZodFirstPartyTypeKind = {}));
var instanceOfType = (cls, params = {
  message: `Input not instance of ${cls.name}`
}) => custom((data) => data instanceof cls, params);
var stringType = ZodString.create;
var numberType = ZodNumber.create;
var nanType = ZodNaN.create;
var bigIntType = ZodBigInt.create;
var booleanType = ZodBoolean.create;
var dateType = ZodDate.create;
var symbolType = ZodSymbol.create;
var undefinedType = ZodUndefined.create;
var nullType = ZodNull.create;
var anyType = ZodAny.create;
var unknownType = ZodUnknown.create;
var neverType = ZodNever.create;
var voidType = ZodVoid.create;
var arrayType = ZodArray.create;
var objectType = ZodObject.create;
var strictObjectType = ZodObject.strictCreate;
var unionType = ZodUnion.create;
var discriminatedUnionType = ZodDiscriminatedUnion.create;
var intersectionType = ZodIntersection.create;
var tupleType = ZodTuple.create;
var recordType = ZodRecord.create;
var mapType = ZodMap.create;
var setType = ZodSet.create;
var functionType = ZodFunction.create;
var lazyType = ZodLazy.create;
var literalType = ZodLiteral.create;
var enumType = ZodEnum.create;
var nativeEnumType = ZodNativeEnum.create;
var promiseType = ZodPromise.create;
var effectsType = ZodEffects.create;
var optionalType = ZodOptional.create;
var nullableType = ZodNullable.create;
var preprocessType = ZodEffects.createWithPreprocess;
var pipelineType = ZodPipeline.create;
var ostring = () => stringType().optional();
var onumber = () => numberType().optional();
var oboolean = () => booleanType().optional();
var coerce = {
  string: ((arg) => ZodString.create({ ...arg, coerce: true })),
  number: ((arg) => ZodNumber.create({ ...arg, coerce: true })),
  boolean: ((arg) => ZodBoolean.create({
    ...arg,
    coerce: true
  })),
  bigint: ((arg) => ZodBigInt.create({ ...arg, coerce: true })),
  date: ((arg) => ZodDate.create({ ...arg, coerce: true }))
};
var NEVER = INVALID;

// shared/schemes.ts
var CHECKED = "2026-12-04";
var SCHEMES = [
  // ───────────────────────────── EDUCATION ─────────────────────────────
  {
    id: "pm-usp-csss",
    name: "PM-USP Central Sector Scheme of Scholarship for College and University Students",
    shortName: "Central Sector Scholarship (CSSS)",
    level: "central",
    department: "Department of Higher Education, Ministry of Education",
    category: "education",
    description: "A merit-cum-means scholarship for students from lower-income families who did very well in their Class XII board exams and are now studying in college or university.",
    intendedFor: "College and university students (regular UG/PG courses) who were in the top 20% of their Class XII board.",
    benefit: {
      text: "Annual scholarship paid directly into an Aadhaar-seeded bank account (Direct Benefit Transfer). The exact amount depends on your course level and year; check the current guidelines.",
      sourceId: "csss-moe",
      status: "verified"
    },
    relevance: [
      { field: "educationLevel", op: "in", value: ["ug", "pg"] }
    ],
    // Only for students currently in college/university (not school, PUC or diploma).
    relevanceRequires: [{ field: "occupation", op: "eq", value: "student" }],
    criteria: [
      {
        id: "top20",
        label: "Scored above the 80th percentile of successful candidates in your stream in the Class XII board exam",
        rule: { field: "class12Top20", op: "eq", value: "yes" },
        sourceId: "csss-faq-2025",
        status: "verified"
      },
      {
        id: "level",
        label: "Studying in a college or university (undergraduate or postgraduate)",
        rule: { field: "educationLevel", op: "in", value: ["ug", "pg"] },
        sourceId: "csss-moe",
        status: "verified"
      },
      {
        id: "regular",
        label: "Pursuing a regular course, not correspondence or distance mode",
        rule: { field: "regularCourse", op: "eq", value: "yes" },
        sourceId: "csss-faq-2025",
        status: "verified"
      },
      {
        id: "income",
        label: "Gross family income up to \u20B94.5 lakh per year",
        rule: { field: "incomeBand", op: "incomeLte", value: 4.5 },
        sourceId: "csss-faq-nsp",
        status: "verified"
      },
      {
        id: "noother",
        label: "Not receiving any other scholarship or fee reimbursement",
        rule: { field: "otherScholarship", op: "eq", value: "no" },
        sourceId: "csss-faq-2025",
        status: "verified"
      }
    ],
    documents: [
      {
        id: "income",
        name: "Income certificate",
        why: "Proves your family income is within \u20B94.5 lakh per year.",
        requirement: "mandatory",
        condition: "Required for fresh (first-time) applicants only.",
        sourceId: "csss-guidelines-copy",
        status: "verified"
      },
      {
        id: "aadhaar",
        name: "Aadhaar (proof of possession or Aadhaar authentication)",
        why: "The guidelines require Aadhaar proof or authentication to receive the benefit.",
        requirement: "mandatory",
        sourceId: "csss-guidelines-2019",
        status: "reverify"
      },
      {
        id: "bank",
        name: "Aadhaar-seeded bank account in your name",
        why: "The scholarship is deposited directly into Aadhaar-seeded bank accounts.",
        requirement: "mandatory",
        sourceId: "csss-moe",
        status: "verified"
      },
      {
        id: "marks",
        name: "Class XII marksheet",
        why: "Used to confirm your Class XII board result.",
        requirement: "unconfirmed",
        sourceId: "csss-myscheme",
        status: "reverify"
      },
      {
        id: "bonafide",
        name: "Proof of admission / bonafide certificate from your institution",
        why: "Your institution verifies your application on the portal.",
        requirement: "unconfirmed",
        sourceId: "csss-myscheme",
        status: "reverify"
      }
    ],
    steps: [
      { id: "elig", title: "Understand eligibility", detail: "Check the five criteria on the eligibility page. The percentile cut-off is set by your Class XII board, not by your raw percentage." },
      { id: "docs", title: "Collect required documents", detail: "Get your income certificate (fresh applicants), Aadhaar and Aadhaar-seeded bank account ready." },
      { id: "portal", title: "Visit the National Scholarship Portal", detail: "Applications for this scheme are made on the National Scholarship Portal (NSP).", link: { label: "Open scholarships.gov.in", url: "https://scholarships.gov.in/" }, sourceId: "csss-moe", status: "verified" },
      { id: "register", title: "Register and complete the form", detail: "Register on NSP, then fill personal, bank and academic details and choose the PM-USP Central Sector Scheme.", warning: "NSP registration steps change from year to year. Follow the instructions shown on the portal itself.", sourceId: "csss-faq-2025", status: "reverify" },
      { id: "upload", title: "Upload documents", detail: "Upload the documents the portal asks for. Check file size and format limits on the portal." },
      { id: "submit", title: "Submit and get institute verification", detail: "After you submit, your institution and then your board/state nodal officer verify the application.", sourceId: "csss-myscheme", status: "verified" },
      { id: "track", title: "Track your status on NSP", detail: "Log in to NSP to check verification and payment status. SevaPath cannot see your application status.", link: { label: "Open scholarships.gov.in", url: "https://scholarships.gov.in/" } }
    ],
    applyUrl: "https://scholarships.gov.in/",
    sources: [
      { id: "nsp-announce", title: "NSP student announcements (AY 2026-27)", publisher: "National Scholarship Portal, Government of India", url: "https://scholarships.gov.in/student-announcements", kind: "official-portal", supports: "CSSS fresh applications: last date for students 30-11-2026; portal open for AY 2026-27 from 1 June 2026; OTR required; CSC services at \u20B930." },
      { id: "csss-myscheme", title: "PM-USP Central Sector Scheme of Scholarship \u2013 scheme page", publisher: "myScheme, Government of India", url: "https://www.myscheme.gov.in/schemes/csss-cus", kind: "official-listing", supports: "Scheme overview, verification by state board / CBSE / CISCE nodal officers, grievance link." },
      { id: "csss-moe", title: "Central Sector Scheme of Scholarship for College and University Students", publisher: "Ministry of Education, Government of India", url: "https://www.education.gov.in/node/255", kind: "primary", supports: "Income limit, DBT into Aadhaar-seeded bank accounts, applications through the National Scholarship Portal." },
      { id: "csss-faq-nsp", title: "FAQ \u2013 Central Sector Scheme of Scholarship (CSSS)", publisher: "Department of Higher Education (on National Scholarship Portal)", url: "https://scholarships.gov.in/public/schemeGuidelines/FAQ_DOHE_CSSS.pdf", kind: "primary", supports: "Merit-cum-means scheme; family income less than \u20B94.5 lakh per annum." },
      { id: "csss-faq-2025", title: "FAQs 2025-26 \u2013 PM-USP Central Sector Scheme of Scholarship", publisher: "Department of Higher Education (copy hosted by NIAMT, a Government of India institute)", url: "https://niamt.ac.in/WriteReadData/FAQ%20College%20And%20University%20Students.pdf", kind: "gov-hosted-copy", supports: "80th percentile, regular course, income up to \u20B94.5 lakh, no other scholarship (fresh applications 2025-26)." },
      { id: "csss-guidelines-copy", title: "Scheme guidelines \u2013 eligibility (income certificate for fresh applicants)", publisher: "Department of Higher Education (copy hosted by NIT Kurukshetra)", url: "https://nitkkr.ac.in/wp-content/uploads/2025/04/Central-Sector-Scheme-Of-Scholarships-For-College-And-University-Students.pdf", kind: "gov-hosted-copy", supports: "Income certificate required only for fresh applicants." },
      { id: "csss-guidelines-2019", title: "Guidelines for the Central Sector Scheme (July 2019)", publisher: "Department of Higher Education (copy hosted by Govt. of Meghalaya)", url: "https://megeducation.gov.in/dhte/other_docs/guidelines/Central%20Sector%20Scheme%20of%20Scholarship%20for%20College%20and%20University%20Students.pdf", kind: "gov-hosted-copy", supports: "Aadhaar proof of possession or authentication (2019 guidelines; may have been updated)." }
    ],
    application: {
      portal: { code: "NSP", name: "National Scholarship Portal (NSP)", url: "https://scholarships.gov.in/" },
      windows: [
        { id: "fresh-2026", label: "Fresh applications, 2026-27", round: "fresh", academicYear: "2026-27", department: "Department of Higher Education", closes: "2026-11-30", sourceId: "nsp-announce", checkedOn: CHECKED, note: 'NSP announcement: "Last date to submit applications by student is 30-11-2026." The announcement text still says "now open"; SevaPath goes by the date. Deadlines are sometimes extended, so check NSP.' },
        { id: "renewal-2026", label: "Renewal applications, 2026-27", round: "renewal", academicYear: "2026-27", department: "Department of Higher Education", checkedOn: CHECKED, note: "No renewal date found on an official NSP page." }
      ],
      help: "NSP services are also available at Common Service Centres (CSC) for a fixed \u20B930 per candidate, as announced on NSP."
    },
    lastVerified: CHECKED,
    verificationNote: "Core eligibility confirmed from Department of Higher Education documents for 2025-26. Scholarship amounts were not confirmed for the current year, so SevaPath does not show them.",
    deadlineNote: "Fresh applications for 2026-27 closed on 30 Nov 2026 (NSP announcement). Watch NSP for extensions and the next round."
  },
  {
    id: "aicte-pragati-degree",
    name: "AICTE Pragati Scholarship Scheme for Girl Students (Technical Degree)",
    shortName: "AICTE Pragati (Degree)",
    level: "central",
    department: "All India Council for Technical Education (AICTE), Ministry of Education",
    category: "education",
    description: "Supports girl students who are starting a technical degree (such as engineering) at an AICTE-approved institution, to encourage more women into technical education.",
    intendedFor: "Girl students admitted to the first year (or second year by lateral entry) of an AICTE-approved technical degree.",
    benefit: {
      text: "An annual scholarship for the duration of the course. Widely reported as \u20B950,000 per year, but SevaPath could not confirm the current amount from an AICTE document.",
      sourceId: "pragati-thapar",
      status: "reverify"
    },
    relevance: [
      { field: "courseType", op: "eq", value: "technical" }
    ],
    // Degree students only (there is a separate Pragati scheme for diploma students, not in this dataset).
    relevanceRequires: [
      { field: "gender", op: "eq", value: "female" },
      { field: "educationLevel", op: "in", value: ["ug"] },
      { field: "occupation", op: "eq", value: "student" }
    ],
    criteria: [
      { id: "girl", label: "Applicant is a girl student", rule: { field: "gender", op: "eq", value: "female" }, sourceId: "pragati-about", status: "verified" },
      { id: "tech", label: "Studying a technical degree course", rule: { field: "courseType", op: "eq", value: "technical" }, sourceId: "pragati-myscheme", status: "verified" },
      { id: "degree", label: "Enrolled in a degree programme (not a diploma)", rule: { field: "educationLevel", op: "eq", value: "ug" }, sourceId: "pragati-myscheme", status: "verified" },
      { id: "aicte", label: "Institution is approved by AICTE", rule: { field: "aicteInstitution", op: "eq", value: "yes" }, sourceId: "pragati-about", status: "verified" },
      { id: "year", label: "Admitted to the 1st year, or to the 2nd year through lateral entry", rule: { field: "yearOfStudy", op: "in", value: ["first", "lateral_second"] }, sourceId: "pragati-pib", status: "verified" },
      { id: "girls2", label: "No more than two girls per family receive the scholarship", rule: { field: "girlsLe2", op: "eq", value: "yes" }, sourceId: "pragati-pib", status: "verified" },
      { id: "income", label: "Family income from all sources less than \u20B98 lakh per year", rule: { field: "incomeBand", op: "incomeLte", value: 8 }, sourceId: "pragati-pib", status: "verified" }
    ],
    documents: [
      { id: "income", name: "Income certificate issued by the State/UT Government", why: "Proves family income is below \u20B98 lakh per year.", requirement: "mandatory", sourceId: "pragati-guidelines-copy", status: "verified" },
      { id: "admission", name: "Proof of admission to an AICTE-approved institution", why: "Shows you are in the first year (or lateral-entry second year).", requirement: "unconfirmed", sourceId: "pragati-myscheme", status: "reverify" },
      { id: "aadhaar", name: "Aadhaar", why: "Usually needed to register on the National Scholarship Portal.", requirement: "unconfirmed", sourceId: "pragati-myscheme", status: "reverify" },
      { id: "bank", name: "Bank account details", why: "Scholarships are paid into the student\u2019s bank account.", requirement: "unconfirmed", sourceId: "pragati-myscheme", status: "reverify" }
    ],
    steps: [
      { id: "elig", title: "Understand eligibility", detail: "Confirm your college is AICTE-approved and that you are in the first year (or lateral-entry second year)." },
      { id: "docs", title: "Collect required documents", detail: "Get an income certificate from the State/UT Government for the preceding financial year." },
      { id: "portal", title: "Visit the National Scholarship Portal", detail: "AICTE scholarships are applied for through the National Scholarship Portal.", link: { label: "Open scholarships.gov.in", url: "https://scholarships.gov.in/" }, warning: "Check the portal for which scholarship list Pragati appears under this year.", status: "reverify" },
      { id: "form", title: "Complete the application form", detail: "Fill in your academic, family income and bank details exactly as on your documents." },
      { id: "upload", title: "Upload documents", detail: "Upload the income certificate and any other documents the portal asks for." },
      { id: "submit", title: "Submit the application", detail: "Submit before the portal\u2019s closing date. Selection is on merit among eligible applicants.", sourceId: "pragati-about", status: "verified" },
      { id: "track", title: "Track status on the official portal", detail: "Use the National Scholarship Portal to see verification and payment status.", link: { label: "Open scholarships.gov.in", url: "https://scholarships.gov.in/" } }
    ],
    applyUrl: "https://scholarships.gov.in/",
    sources: [
      { id: "nsp-announce", title: "NSP student announcements (AY 2026-27)", publisher: "National Scholarship Portal, Government of India", url: "https://scholarships.gov.in/student-announcements", kind: "official-portal", supports: "Checked for AICTE Pragati dates on 4 Dec 2026: none listed." },
      { id: "pragati-myscheme", title: "Pragati Scholarship Scheme For Girl Students (Technical Degree)", publisher: "myScheme, Government of India", url: "https://www.myscheme.gov.in/schemes/psgs-deg", kind: "official-listing", supports: "Scheme listing under the Ministry of Education; technical degree students." },
      { id: "pragati-pib", title: "Scholarship scheme under AICTE to encourage girl students to pursue technical education (PIB, 8 Dec 2021)", publisher: "Press Information Bureau (hosted by Ministry of Education)", url: "https://www.education.gov.in/sites/upload_files/mhrd/files/ru1125.pdf", kind: "primary", supports: "1st year or lateral-entry 2nd year; maximum two girls per family; family income below \u20B98 lakh." },
      { id: "pragati-about", title: "Pragati \u2013 About the Scheme", publisher: "AICTE", url: "https://aicte.gov.in/sites/default/files/About%20the%20Scheme_ps_16.pdf", kind: "primary", supports: "Scheme aimed at girls in technical education; AICTE-approved institutions; merit-based selection." },
      { id: "pragati-guidelines-copy", title: "Guidelines for AICTE Pragati Scholarship (Degree) 2020-21", publisher: "AICTE (copy hosted by VSSUT, a Government of Odisha university)", url: "https://www.vssut.ac.in/documents/AICTE%20pragati.pdf", kind: "gov-hosted-copy", supports: "Valid income certificate issued by State/UT Government must be enclosed." },
      { id: "pragati-thapar", title: "Notice: details of AICTE Pragati Scheme 2024-25", publisher: "Thapar Institute (institution notice, not a government source)", url: "https://www.thapar.edu/upload/files/NOTICE%20FOR%20DETAILS%20OF%20AICTE%20PRAGATI%20SCHEME%2024-25.pdf", kind: "secondary", supports: "Reported \u20B950,000 per annum (needs confirmation from AICTE)." }
    ],
    application: {
      portal: { code: "NSP", name: "National Scholarship Portal (NSP)", url: "https://scholarships.gov.in/" },
      windows: [
        { id: "fresh-2026", label: "Fresh applications, 2026-27", round: "fresh", academicYear: "2026-27", department: "AICTE", checkedOn: CHECKED, note: "The NSP announcements page did not mention AICTE Pragati when checked." }
      ],
      help: "NSP services are also available at Common Service Centres (CSC) for a fixed \u20B930 per candidate, as announced on NSP."
    },
    lastVerified: CHECKED,
    verificationNote: "Eligibility confirmed from AICTE and PIB documents (2021). Scholarship amount is reported widely but SevaPath did not find it in a current AICTE notification.",
    deadlineNote: "Deadlines are announced on the National Scholarship Portal each year. SevaPath does not show a deadline because it could not verify the current one."
  },
  {
    id: "ka-ssp-postmatric",
    name: "Karnataka State Scholarship Portal (SSP) \u2013 Post-Matric Scholarships",
    shortName: "Karnataka SSP Post-Matric",
    level: "state",
    state: "Karnataka",
    department: "Government of Karnataka (Social Welfare, Tribal Welfare, Backward Classes Welfare, Minorities Welfare and other departments)",
    category: "education",
    description: "Karnataka\u2019s single portal for post-matric (Class 11 onwards) scholarships and fee reimbursement offered by several state departments, mainly for SC, ST, backward-class and minority students.",
    intendedFor: "Karnataka students studying after Class 10, mostly from SC, ST, backward-class and minority communities.",
    benefit: {
      text: "Fee reimbursement and/or maintenance allowance, depending on the department, your category and your course.",
      sourceId: "ssp-portal",
      status: "reverify"
    },
    relevance: [
      { field: "occupation", op: "eq", value: "student" }
    ],
    relevanceRequires: [
      { field: "state", op: "eq", value: "Karnataka" },
      { field: "educationLevel", op: "in", value: ["class12", "diploma", "ug", "pg"] }
    ],
    criteria: [
      { id: "domicile", label: "Domicile of Karnataka", rule: { field: "state", op: "eq", value: "Karnataka" }, sourceId: "ssp-mysore", status: "reverify" },
      { id: "postmatric", label: "Studying after Class 10 (Class 11 onwards, diploma, UG or PG)", rule: { field: "educationLevel", op: "in", value: ["class12", "diploma", "ug", "pg"] }, sourceId: "ssp-portal", status: "reverify" },
      { id: "category", label: "Your category decides which department\u2019s scheme you apply under: SC (Social Welfare), ST (Tribal Welfare), backward classes (Backward Classes Welfare), minorities (Minorities Welfare). General-category students can apply under some departments too, such as Disability Welfare and Collegiate Education", rule: { field: "category", op: "in", value: ["sc", "st", "obc", "minority", "general"] }, sourceId: "ssp-mysore", status: "reverify" },
      { id: "income", label: "Family income within the limit set by the department for your category (limits differ by department and change by notification)", sourceId: "ssp-mysore", status: "reverify" }
    ],
    documents: [
      { id: "caste-income", name: "Caste and income certificates (with RD number) issued by the Government of Karnataka", why: "The portal checks your category and income against Revenue Department records.", requirement: "unconfirmed", sourceId: "ssp-mysore", status: "reverify" },
      { id: "aadhaar", name: "Aadhaar (for registration and e-KYC)", why: "Used to register on the portal.", requirement: "unconfirmed", sourceId: "ssp-portal", status: "reverify" },
      { id: "marks", name: "Previous year marks card", why: "Some departments set minimum marks.", requirement: "unconfirmed", sourceId: "ssp-portal", status: "reverify" },
      { id: "fee", name: "Fee receipt / admission details from your college", why: "Needed for fee reimbursement.", requirement: "unconfirmed", sourceId: "ssp-portal", status: "reverify" }
    ],
    steps: [
      { id: "elig", title: "Find your department\u2019s scheme", detail: "Eligibility depends on which department covers your category. Read that department\u2019s current notification on the SSP portal.", warning: "Income limits and categories differ by department. SevaPath cannot assess your income eligibility for this one." },
      { id: "docs", title: "Collect required documents", detail: "Make sure your caste and income certificates are valid and carry an RD number." },
      { id: "portal", title: "Visit the SSP post-matric portal", detail: "Register as a student on the Karnataka State Scholarship Portal.", link: { label: "Open ssp.postmatric.karnataka.gov.in", url: "https://ssp.postmatric.karnataka.gov.in/" }, sourceId: "ssp-portal", status: "verified" },
      { id: "form", title: "Complete the application", detail: "Fill in your course, college and bank details on the portal." },
      { id: "upload", title: "Upload documents", detail: "Upload the documents the portal lists for your department." },
      { id: "submit", title: "Submit the application", detail: "Submit and keep your application number." },
      { id: "track", title: "Track status on SSP", detail: "Check status on the same portal. The post-matric helpline is listed by Karnataka universities as 080-44554455 (postmatrichelp@karnataka.gov.in).", sourceId: "ssp-mangalore", status: "reverify" }
    ],
    applyUrl: "https://ssp.postmatric.karnataka.gov.in/",
    sources: [
      { id: "ssp-portal", title: "State Scholarship Portal \u2013 Post-Matric", publisher: "Government of Karnataka", url: "https://ssp.postmatric.karnataka.gov.in/", kind: "official-portal", supports: "Official application portal for Karnataka post-matric scholarships." },
      { id: "ssp-mysore", title: "SSP Post-Matric Scholarship \u2013 release of application module 2020-21", publisher: "Government of Karnataka circular (copy hosted by University of Mysore)", url: "https://uni-mysore.ac.in/Kannada/sites/default/files/content/ssp_-_post-matric_scholarship_-_release_of_application_aubmission_module_-_2020-21_-_updated_document.pdf", kind: "gov-hosted-copy", supports: "Departments, categories and income limits as of 2020-21 (older; limits may have changed), including the Disability Welfare Department covering SC/ST/BCM/Brahmin/General students." },
      { id: "ssp-mangalore", title: "SSP Post-Matric Scholarship \u2013 helpline", publisher: "Mangalore University", url: "https://mangaloreuniversity.ac.in/node/3786.html", kind: "gov-hosted-copy", supports: "Helpline 080 44554455 and postmatrichelp@karnataka.gov.in." }
    ],
    application: {
      portal: { code: "SSP", name: "State Scholarship Portal (SSP), Karnataka", url: "https://ssp.postmatric.karnataka.gov.in/" },
      windows: [
        { id: "sw", label: "Post-matric 2026-27 (Social Welfare)", round: "all", academicYear: "2026-27", department: "Social Welfare Department", categories: ["sc"], sourceId: "ssp-portal", checkedOn: CHECKED, note: "Each department publishes its own last date on SSP. SevaPath could not open the official portal to confirm it, and unofficial sites disagree." },
        { id: "tw", label: "Post-matric 2026-27 (Tribal Welfare)", round: "all", academicYear: "2026-27", department: "Tribal Welfare Department", categories: ["st"], sourceId: "ssp-portal", checkedOn: CHECKED, note: "Each department publishes its own last date on SSP. Not confirmed from the official portal." },
        { id: "bcw", label: "Post-matric / fee concession 2026-27 (Backward Classes Welfare)", round: "all", academicYear: "2026-27", department: "Backward Classes Welfare Department", categories: ["obc"], sourceId: "ssp-portal", checkedOn: CHECKED, note: "Each department publishes its own last date on SSP. Not confirmed from the official portal." },
        { id: "mw", label: "Post-matric 2026-27 (Minorities Welfare)", round: "all", academicYear: "2026-27", department: "Minorities Welfare Department", categories: ["minority"], sourceId: "ssp-portal", checkedOn: CHECKED, note: "Each department publishes its own last date on SSP. Not confirmed from the official portal." },
        { id: "gen", label: "Post-matric 2026-27 (departments open to general category, e.g. Collegiate Education, Disability Welfare)", round: "all", academicYear: "2026-27", department: "Collegiate Education / Disability Welfare and others", categories: ["general"], sourceId: "ssp-portal", checkedOn: CHECKED, note: "Each department publishes its own last date on SSP. Not confirmed from the official portal." }
      ],
      help: "SSP post-matric helpline: 080-44554455, postmatrichelp@karnataka.gov.in (as published by Karnataka universities). Scholarship guides also list 1902."
    },
    lastVerified: CHECKED,
    verificationNote: 'Portal confirmed. Department-wise income limits were only found in a 2020-21 circular, so SevaPath shows them as "requires re-verification" and never marks you as eligible for this one.',
    deadlineNote: "Each department announces its own dates on SSP. SevaPath does not show a deadline because it could not verify the current one."
  },
  // ───────────────────────────── AGRICULTURE ─────────────────────────────
  {
    id: "pm-kisan",
    name: "Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)",
    shortName: "PM-KISAN",
    level: "central",
    department: "Department of Agriculture and Farmers Welfare, Ministry of Agriculture and Farmers Welfare",
    category: "agriculture",
    description: "Direct income support for land-holding farmer families to help with farming and household needs.",
    intendedFor: "Farmer families who hold cultivable land in their name, subject to exclusion criteria.",
    benefit: {
      text: "\u20B96,000 per year per eligible farmer family, paid in three equal instalments of \u20B92,000 into an Aadhaar-seeded bank account.",
      sourceId: "pmkisan-pib-2025",
      status: "verified"
    },
    relevance: [
      { field: "occupation", op: "eq", value: "farmer" },
      { field: "landOwner", op: "eq", value: "yes" }
    ],
    criteria: [
      { id: "land", label: "Your family holds cultivable land in its name (land-holding farmer family)", rule: { field: "landOwner", op: "eq", value: "yes" }, sourceId: "pmkisan-pib-2025", status: "verified" },
      { id: "tax", label: "No family member paid income tax in the last assessment year", rule: { field: "incomeTaxPayer", op: "eq", value: "no" }, sourceId: "pmkisan-faq", status: "verified" },
      { id: "excluded", label: "No family member is in an excluded category (for example serving/retired government officers, constitutional post holders, or registered professionals such as doctors, engineers, lawyers and chartered accountants)", rule: { field: "excludedPost", op: "eq", value: "no" }, sourceId: "pmkisan-faq", status: "verified" }
    ],
    documents: [
      { id: "aadhaar", name: "Aadhaar number", why: "Benefits are credited only to accounts linked with the farmer\u2019s Aadhaar.", requirement: "mandatory", sourceId: "pmkisan-faq", status: "verified" },
      { id: "bank", name: "Bank account details (Aadhaar-seeded)", why: "No benefit can be paid if bank details are not provided.", requirement: "mandatory", sourceId: "pmkisan-faq", status: "verified" },
      { id: "land", name: "Land ownership records", why: "States verify land holding against their land records.", requirement: "unconfirmed", sourceId: "pmkisan-portal", status: "reverify" },
      { id: "ekyc", name: "e-KYC (OTP on the portal or biometric at a CSC)", why: "e-KYC is required before instalments are released.", requirement: "mandatory", sourceId: "pmkisan-portal", status: "reverify" }
    ],
    steps: [
      { id: "elig", title: "Understand eligibility", detail: "Check that no one in your family falls under the exclusion list. The family is treated as one unit." },
      { id: "docs", title: "Collect required documents", detail: "Keep your Aadhaar, bank passbook and land records ready." },
      { id: "portal", title: "Visit the PM-KISAN portal", detail: 'Use "New Farmer Registration" in the Farmers Corner, or register through your nearest Common Service Centre (CSC).', link: { label: "Open pmkisan.gov.in", url: "https://pmkisan.gov.in/" }, sourceId: "pmkisan-faq", status: "verified" },
      { id: "form", title: "Complete the registration form", detail: "Enter your Aadhaar, state and land details exactly as in your records." },
      { id: "ekyc", title: "Complete e-KYC", detail: "Complete OTP-based e-KYC on the portal, or biometric e-KYC at a CSC.", warning: "Instalments may be held if e-KYC is pending.", sourceId: "pmkisan-portal", status: "reverify" },
      { id: "submit", title: "Submit and wait for state verification", detail: "Your state government verifies land records before you are added as a beneficiary." },
      { id: "track", title: "Track status on the official portal", detail: "Use the beneficiary status option on pmkisan.gov.in. SevaPath cannot see your status.", link: { label: "Open pmkisan.gov.in", url: "https://pmkisan.gov.in/" } }
    ],
    applyUrl: "https://pmkisan.gov.in/",
    sources: [
      { id: "pmkisan-portal", title: "PM-KISAN official portal", publisher: "Ministry of Agriculture and Farmers Welfare", url: "https://pmkisan.gov.in/", kind: "official-portal", supports: "Registration, e-KYC and beneficiary status." },
      { id: "pmkisan-faq", title: "PM-KISAN Frequently Asked Questions (Nov 2021)", publisher: "Press Information Bureau", url: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2021/nov/doc2021112361.pdf", kind: "primary", supports: "Exclusion criteria (income tax payers, professionals and others); Aadhaar and bank details required; registration links." },
      { id: "pmkisan-pib-2025", title: "PM-KISAN backgrounder (Nov 2025)", publisher: "Press Information Bureau", url: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251120700401.pdf", kind: "primary", supports: "\u20B96,000 per year in three \u20B92,000 instalments via DBT to Aadhaar-seeded accounts; eligibility criteria." }
    ],
    application: {
      portal: { code: "OTHER", name: "PM-KISAN portal", url: "https://pmkisan.gov.in/" },
      windows: [],
      rolling: { sourceId: "pmkisan-faq", checkedOn: CHECKED, note: "New farmer registration is a standing facility on the portal and at CSCs; the official FAQ gives no closing date." }
    },
    lastVerified: CHECKED,
    verificationNote: "Benefit and exclusions confirmed from PIB documents. The full exclusion list is longer than shown here; read it in the FAQ before applying.",
    deadlineNote: "Registration is open throughout the year; instalments follow the government\u2019s release schedule."
  },
  // ───────────────────────────── WOMEN & CHILD ─────────────────────────────
  {
    id: "pmmvy",
    name: "Pradhan Mantri Matru Vandana Yojana (PMMVY)",
    shortName: "PMMVY",
    level: "central",
    department: "Ministry of Women and Child Development",
    category: "women",
    description: "A maternity benefit that gives cash support to pregnant women and new mothers so they can rest and eat well before and after delivery.",
    intendedFor: "Pregnant women and lactating mothers, for the first child, and for the second child if it is a girl.",
    benefit: {
      text: "\u20B95,000 for the first child in two instalments; \u20B96,000 for a second child in one instalment after birth, if the second child is a girl.",
      sourceId: "pmmvy-delhi",
      status: "verified"
    },
    relevance: [
      { field: "pregnancy", op: "in", value: ["pregnant", "recent_birth"] }
    ],
    criteria: [
      { id: "woman", label: "Pregnant woman or mother who has recently given birth", rule: { field: "pregnancy", op: "in", value: ["pregnant", "recent_birth"] }, sourceId: "pmmvy-pib", status: "verified" },
      { id: "order", label: "This is your first child, or your second child is a girl", rule: { field: "childOrder", op: "in", value: ["first", "second_girl"] }, sourceId: "pmmvy-delhi", status: "verified" },
      { id: "category", label: "You belong to an eligible category, for example you hold a BPL card (the full list of eligible categories is in the scheme guidelines)", rule: { field: "bplCard", op: "eq", value: "yes" }, soft: true, sourceId: "pmmvy-pib", status: "reverify" }
    ],
    documents: [
      { id: "mcp", name: "Mother and Child Protection (MCP) Card", why: "Records your antenatal check-ups, which are a condition for the instalments.", requirement: "mandatory", sourceId: "pmmvy-pib", status: "verified" },
      { id: "proof", name: "Proof of eligibility (for example a BPL card)", why: "Shows you belong to an eligible category.", requirement: "conditional", condition: "The kind of proof depends on your eligible category.", sourceId: "pmmvy-pib", status: "verified" },
      { id: "aadhaar", name: "Aadhaar", why: "Commonly required for registration.", requirement: "unconfirmed", sourceId: "pmmvy-portal", status: "reverify" },
      { id: "bank", name: "Bank or post office account details", why: "Money is paid by Direct Benefit Transfer.", requirement: "unconfirmed", sourceId: "pmmvy-portal", status: "reverify" }
    ],
    steps: [
      { id: "elig", title: "Understand eligibility", detail: "Check that this is your first child, or that your second child is a girl, and that you are in an eligible category." },
      { id: "docs", title: "Collect required documents", detail: "Keep your MCP card and eligibility proof (such as a BPL card) ready." },
      { id: "portal", title: "Register through Anganwadi or the PMMVY portal", detail: "Register at your nearest Anganwadi centre or health facility, or on the PMMVY portal.", link: { label: "Open pmmvy.wcd.gov.in", url: "https://pmmvy.wcd.gov.in/" }, sourceId: "pmmvy-pib", status: "verified" },
      { id: "form", title: "Complete the application form", detail: "Your Anganwadi worker or ASHA can help you fill the form." },
      { id: "upload", title: "Submit documents", detail: "Provide your MCP card details and eligibility proof." },
      { id: "submit", title: "Complete health conditions for each instalment", detail: "Instalments depend on conditions such as antenatal check-ups and child immunisation.", warning: "Register early. There is a time limit after childbirth for registration; confirm it with your Anganwadi worker.", status: "reverify" },
      { id: "track", title: "Track status on the official portal", detail: "Ask your Anganwadi worker or check the PMMVY portal. SevaPath cannot see your status.", link: { label: "Open pmmvy.wcd.gov.in", url: "https://pmmvy.wcd.gov.in/" } }
    ],
    applyUrl: "https://pmmvy.wcd.gov.in/",
    sources: [
      { id: "pmmvy-portal", title: "PMMVY official portal", publisher: "Ministry of Women and Child Development", url: "https://pmmvy.wcd.gov.in/", kind: "official-portal", supports: "Online enrolment portal." },
      { id: "pmmvy-pib", title: "Pradhan Mantri Matru Vandana Yojana \u2013 backgrounder (Aug 2025)", publisher: "Press Information Bureau", url: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/aug/doc2025825619601.pdf", kind: "primary", supports: "Maternity benefit for pregnant and lactating women; portal link; MCP card and eligibility proof (e.g. BPL card) required." },
      { id: "pmmvy-delhi", title: "Pradhan Mantri Matru Vandana Yojana (PMMVY)", publisher: "Department of Women and Child Development, Govt. of NCT of Delhi", url: "https://wcd.delhi.gov.in/hi/node/47312", kind: "primary", supports: "\u20B95,000 in two instalments for the first child; \u20B96,000 in one instalment for a second girl child." }
    ],
    application: {
      portal: { code: "OTHER", name: "PMMVY portal / Anganwadi centre", url: "https://pmmvy.wcd.gov.in/" },
      windows: [{ id: "all", label: "Registration", round: "all", checkedOn: CHECKED, note: "No application window is published. Registration is tied to your pregnancy and childbirth dates; ask your Anganwadi worker." }]
    },
    lastVerified: CHECKED,
    verificationNote: 'Benefit amounts and required documents confirmed from government sources. The full list of eligible categories is in the scheme guidelines, so SevaPath asks only about a BPL card and treats "no" as "needs checking".',
    deadlineNote: "There is no annual deadline, but there is a time limit after childbirth for registration. Confirm it with your Anganwadi worker."
  },
  {
    id: "ka-gruha-lakshmi",
    name: "Gruha Lakshmi Scheme (Karnataka)",
    shortName: "Gruha Lakshmi",
    level: "state",
    state: "Karnataka",
    department: "Department of Women and Child Development, Government of Karnataka",
    category: "women",
    description: "Monthly financial assistance to the woman who is registered as head of the family on the household\u2019s ration card in Karnataka.",
    intendedFor: "Women in Karnataka registered as head of family on an Antyodaya, BPL or APL ration card.",
    benefit: {
      text: "\u20B92,000 per month paid to the woman head of the family by Direct Benefit Transfer.",
      sourceId: "gl-dh",
      status: "reverify"
    },
    relevance: [
      { field: "rationHead", op: "eq", value: "yes" },
      { field: "occupation", op: "in", value: ["homemaker", "unorganised", "farmer", "unemployed", "salaried", "retired"] }
    ],
    relevanceRequires: [
      { field: "gender", op: "eq", value: "female" },
      { field: "state", op: "eq", value: "Karnataka" }
    ],
    criteria: [
      { id: "ka", label: "Permanent resident of Karnataka", rule: { field: "state", op: "eq", value: "Karnataka" }, sourceId: "gl-vikaspedia", status: "verified" },
      { id: "woman", label: "Applicant is a woman", rule: { field: "gender", op: "eq", value: "female" }, sourceId: "gl-vikaspedia", status: "verified" },
      { id: "head", label: "Registered as head of the family on an Antyodaya, BPL or APL ration card", rule: { field: "rationHead", op: "eq", value: "yes" }, sourceId: "gl-vikaspedia", status: "verified" },
      { id: "tax", label: "Neither you nor your husband pays income tax", rule: { field: "incomeTaxPayer", op: "eq", value: "no" }, sourceId: "gl-dh", status: "reverify" },
      { id: "gst", label: "Neither you nor your husband files GST returns", rule: { field: "gstFiler", op: "eq", value: "no" }, sourceId: "gl-dh", status: "reverify" }
    ],
    documents: [
      { id: "ration", name: "Ration card showing you as head of the family", why: "Head-of-family status on the ration card is the core requirement.", requirement: "mandatory", sourceId: "gl-vikaspedia", status: "verified" },
      { id: "aadhaar", name: "Aadhaar of applicant (and husband)", why: "Used for identity and to check exclusions.", requirement: "unconfirmed", sourceId: "gl-myscheme", status: "reverify" },
      { id: "bank", name: "Aadhaar-linked bank account", why: "Payments are made by DBT.", requirement: "unconfirmed", sourceId: "gl-myscheme", status: "reverify" }
    ],
    steps: [
      { id: "elig", title: "Understand eligibility", detail: "Only one woman per household can receive the benefit. If you are not head of family on the ration card, that must be updated first." },
      { id: "docs", title: "Collect required documents", detail: "Keep your ration card, Aadhaar and bank details ready." },
      { id: "portal", title: "Visit Seva Sindhu", detail: "Karnataka\u2019s guarantee schemes are applied for through the Seva Sindhu portal or at Karnataka One / Grama One / Bangalore One centres.", link: { label: "Open sevasindhu.karnataka.gov.in", url: "https://sevasindhu.karnataka.gov.in/" }, status: "reverify" },
      { id: "form", title: "Complete the application form", detail: "Enter your ration card number and Aadhaar details." },
      { id: "upload", title: "Upload or present documents", detail: "Provide the documents asked for on the portal or at the centre." },
      { id: "submit", title: "Submit the application", detail: "Keep the acknowledgement number." },
      { id: "track", title: "Track payment status", detail: "Check payment status using official Government of Karnataka channels. SevaPath cannot see your status." }
    ],
    applyUrl: "https://sevasindhu.karnataka.gov.in/",
    sources: [
      { id: "gl-myscheme", title: "Griha Lakshmi Scheme", publisher: "myScheme, Government of India", url: "https://www.myscheme.gov.in/schemes/gls", kind: "official-listing", supports: "Scheme listing with eligibility, exclusions and documents." },
      { id: "gl-vikaspedia", title: "Gruha Lakshmi Scheme \u2013 Karnataka", publisher: "Vikaspedia (Government of India, MeitY / C-DAC)", url: "https://en.vikaspedia.in/viewcontent/schemesall/state-specific-schemes/welfare-schemes-of-karnataka/gruha-lakshmi-scheme-karnataka?lgn=en", kind: "gov-hosted-copy", supports: "Permanent resident; head of family on Antyodaya/BPL/APL ration card; one woman per household." },
      { id: "gl-dh", title: "Tax-paying women out of Gruha Lakshmi: Karnataka govt (news report on the government order)", publisher: "Deccan Herald (news, not a government source)", url: "https://www.deccanherald.com/india/karnataka/tax-paying-women-out-of-gruha-lakshmi-karnataka-govt-1225467.html", kind: "secondary", supports: "\u20B92,000 per month; exclusion of income-tax payers and GST filers (as reported)." }
    ],
    application: {
      portal: { code: "OTHER", name: "Seva Sindhu (Karnataka)", url: "https://sevasindhu.karnataka.gov.in/" },
      windows: [{ id: "all", label: "Registration", round: "all", checkedOn: CHECKED, note: "No current registration dates found in official sources." }],
      help: "Ask at a Karnataka One / Grama One / Bangalore One centre."
    },
    lastVerified: CHECKED,
    verificationNote: "Core eligibility confirmed from Vikaspedia (a Government of India platform). The amount and the tax/GST exclusions come from news reports of the government order, so they are marked for re-verification.",
    deadlineNote: "No fixed deadline found. Check Seva Sindhu for the current status of registrations."
  },
  // ───────────────────────────── EMPLOYMENT ─────────────────────────────
  {
    id: "ka-yuva-nidhi",
    name: "Yuva Nidhi Scheme (Karnataka)",
    shortName: "Yuva Nidhi",
    level: "state",
    state: "Karnataka",
    department: "Department of Skill Development, Entrepreneurship and Livelihood (Employment & Training), Government of Karnataka",
    category: "employment",
    description: "Temporary monthly unemployment allowance for educated young people in Karnataka who have not found a job after finishing a degree or diploma.",
    intendedFor: "Karnataka graduates and diploma holders who remain unemployed after completing their course.",
    benefit: {
      text: "\u20B93,000 per month for eligible graduates and \u20B91,500 per month for eligible diploma holders, for a limited period.",
      sourceId: "yn-vikaspedia",
      status: "verified"
    },
    relevance: [
      { field: "occupation", op: "eq", value: "unemployed" },
      { field: "educationLevel", op: "in", value: ["graduate_done", "diploma_done"] }
    ],
    relevanceRequires: [{ field: "state", op: "eq", value: "Karnataka" }],
    criteria: [
      { id: "ka", label: "Permanent resident (domicile) of Karnataka", rule: { field: "state", op: "eq", value: "Karnataka" }, sourceId: "yn-vikaspedia", status: "verified" },
      { id: "qual", label: "Holds a graduation degree or diploma from a recognised institution", rule: { field: "educationLevel", op: "in", value: ["graduate_done", "diploma_done"] }, sourceId: "yn-vikaspedia", status: "verified" },
      { id: "unemp", label: "Has remained unemployed for 180 days after the result / provisional degree certificate", rule: { field: "unemployed180", op: "eq", value: "yes" }, sourceId: "yn-bcu", status: "verified" },
      { id: "notemployed", label: "Not employed or self-employed (including through loans under government schemes)", rule: { field: "occupation", op: "nin", value: ["salaried", "unorganised"] }, sourceId: "yn-bcu", status: "reverify" },
      { id: "period", label: "Completed the course during the notified eligibility period (passing years are notified by the government)", sourceId: "yn-vikaspedia", status: "reverify" }
    ],
    documents: [
      { id: "aadhaar", name: "Aadhaar linked to your mobile number", why: "Registration is OTP-based and needs Aadhaar linked to your mobile.", requirement: "mandatory", sourceId: "yn-bcu", status: "verified" },
      { id: "cert", name: "Degree / diploma certificate or provisional certificate", why: "The government verifies your educational qualification.", requirement: "mandatory", sourceId: "yn-vikaspedia", status: "verified" },
      { id: "bank", name: "Bank account details", why: "The allowance is paid to your bank account.", requirement: "mandatory", sourceId: "yn-vikaspedia", status: "verified" },
      { id: "domicile", name: "Proof of Karnataka domicile", why: "The scheme is only for Karnataka domicile candidates.", requirement: "unconfirmed", sourceId: "yn-vikaspedia", status: "reverify" }
    ],
    steps: [
      { id: "elig", title: "Understand eligibility", detail: "Check that your passing year falls in the period currently notified by the government.", warning: "The scheme started with the 2022-23 batch; check which batches are currently covered.", sourceId: "yn-bcu", status: "reverify" },
      { id: "docs", title: "Collect required documents", detail: "Link Aadhaar to your mobile, and keep your certificate and bank details ready." },
      { id: "portal", title: "Visit Seva Sindhu", detail: 'Apply for "Yuva Nidhi" on the Seva Sindhu portal.', link: { label: "Open sevasindhu.karnataka.gov.in", url: "https://sevasindhu.karnataka.gov.in/" }, sourceId: "yn-vikaspedia", status: "verified" },
      { id: "form", title: "Complete the application form", detail: "Fill personal, educational and bank account details." },
      { id: "upload", title: "Upload documents", detail: "Upload your certificate and other documents asked for." },
      { id: "submit", title: "Submit and declare unemployment", detail: "Beneficiaries may need to submit a periodic self-declaration that they remain unemployed.", status: "reverify" },
      { id: "track", title: "Track status", detail: "Use Seva Sindhu to check your application. SevaPath cannot see your status.", link: { label: "Open sevasindhu.karnataka.gov.in", url: "https://sevasindhu.karnataka.gov.in/" } }
    ],
    applyUrl: "https://sevasindhu.karnataka.gov.in/",
    sources: [
      { id: "yn-vikaspedia", title: "Yuva Nidhi Scheme \u2013 Karnataka", publisher: "Vikaspedia (Government of India, MeitY / C-DAC)", url: "https://en.vikaspedia.in/viewcontent/schemesall/state-specific-schemes/welfare-schemes-of-karnataka/yuva-nidhi-scheme-karnataka?lgn=en", kind: "gov-hosted-copy", supports: "\u20B93,000 / \u20B91,500 per month; Karnataka residents; graduates/diploma holders; verification; apply via Seva Sindhu." },
      { id: "yn-bcu", title: "Guidelines for Yuva Nidhi (English)", publisher: "Government of Karnataka guidelines (copy hosted by Bengaluru City University)", url: "https://bcu.ac.in/documents/Yuvanidhi/Guidelines%20for%20YUVANIDHI%20English.pdf", kind: "gov-hosted-copy", supports: "2022-23 batch; 180 days after result; Aadhaar linked to mobile; exclusions." }
    ],
    application: {
      portal: { code: "OTHER", name: "Seva Sindhu (Karnataka)", url: "https://sevasindhu.karnataka.gov.in/" },
      windows: [{ id: "all", label: "Registration (current batch)", round: "all", checkedOn: CHECKED, note: "No current registration dates found in official sources." }]
    },
    lastVerified: CHECKED,
    verificationNote: "Benefit and core eligibility confirmed. Which passing years are currently covered could not be confirmed, so SevaPath never marks you as fully eligible.",
    deadlineNote: "No single deadline; registration is through Seva Sindhu. Check the portal for the current batch."
  },
  {
    id: "apy",
    name: "Atal Pension Yojana (APY)",
    shortName: "Atal Pension Yojana",
    level: "central",
    department: "Department of Financial Services, Ministry of Finance (administered by PFRDA)",
    category: "employment",
    description: "A voluntary, contributory pension scheme that gives a guaranteed monthly pension from age 60, aimed at workers without other pension coverage.",
    intendedFor: "Indian citizens aged 18\u201340 with a savings bank or post office account who are not income-tax payers.",
    benefit: {
      text: "A guaranteed monthly pension between \u20B91,000 and \u20B95,000 from age 60, depending on how much you contribute and the age you join.",
      sourceId: "apy-pib",
      status: "verified"
    },
    relevance: [
      { field: "occupation", op: "in", value: ["unorganised", "farmer", "homemaker", "unemployed", "salaried"] }
    ],
    relevanceRequires: [
      { field: "age", op: "gte", value: 18 },
      { field: "age", op: "lte", value: 40 }
    ],
    criteria: [
      { id: "age", label: "Aged between 18 and 40 years when joining", rule: { field: "age", op: "gte", value: 18 }, sourceId: "apy-pfrda", status: "verified" },
      { id: "age2", label: "Not older than 40 years when joining", rule: { field: "age", op: "lte", value: 40 }, sourceId: "apy-pfrda", status: "verified" },
      { id: "account", label: "Has a savings bank account or post office savings account", rule: { field: "savingsAccount", op: "eq", value: "yes" }, sourceId: "apy-pfrda", status: "verified" },
      { id: "tax", label: "Is not and has never been an income-tax payer (rule in force since 1 October 2022)", rule: { field: "incomeTaxPayer", op: "eq", value: "no" }, sourceId: "apy-pfrda", status: "verified" }
    ],
    documents: [
      { id: "account", name: "Savings bank or post office savings account", why: "Contributions are auto-debited from this account.", requirement: "mandatory", sourceId: "apy-pib", status: "verified" },
      { id: "aadhaar", name: "Aadhaar", why: "Can be provided at enrolment.", requirement: "conditional", condition: "Commonly used for KYC at enrolment.", sourceId: "apy-myscheme", status: "reverify" },
      { id: "mobile", name: "Active mobile number", why: "For updates on contributions.", requirement: "unconfirmed", sourceId: "apy-myscheme", status: "reverify" }
    ],
    steps: [
      { id: "elig", title: "Understand eligibility", detail: "You must contribute every month (or quarter/half-year) until age 60. Choose a pension amount you can afford to contribute for." },
      { id: "docs", title: "Collect required documents", detail: "You need a savings account; keep your Aadhaar and mobile number handy." },
      { id: "portal", title: "Visit your bank or post office branch", detail: "Enrol at the bank or post office branch where you hold your savings account.", link: { label: "Read APY details on PFRDA", url: "https://pfrda.org.in/web/pfrda/schemes/atal-pension-yojana-apy" }, sourceId: "apy-pfrda", status: "verified" },
      { id: "form", title: "Complete the APY registration form", detail: "Choose your pension amount and nominee. The branch will tell you your contribution." },
      { id: "upload", title: "Give auto-debit consent", detail: "Contributions are auto-debited from your account; keep enough balance to avoid penalties.", sourceId: "apy-pib", status: "verified" },
      { id: "submit", title: "Submit and receive your PRAN", detail: "Keep the acknowledgement and your Permanent Retirement Account Number (PRAN).", status: "reverify" },
      { id: "track", title: "Track contributions", detail: "Check statements through your bank or the official NPS/APY channels. SevaPath cannot see your account." }
    ],
    applyUrl: "https://pfrda.org.in/web/pfrda/schemes/atal-pension-yojana-apy",
    sources: [
      { id: "apy-pfrda", title: "Atal Pension Yojana (APY) \u2013 overview and eligibility", publisher: "Pension Fund Regulatory and Development Authority (PFRDA)", url: "https://pfrda.org.in/web/pfrda/schemes/atal-pension-yojana-apy", kind: "primary", supports: "Age 18\u201340; savings account; income-tax payers not eligible from 1 Oct 2022." },
      { id: "apy-pib", title: "Atal Pension Yojana \u2013 backgrounder (May 2025)", publisher: "Press Information Bureau", url: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/may/doc202558551701.pdf", kind: "primary", supports: "Pension \u20B91,000\u2013\u20B95,000; contribution ranges; bank account mandatory for auto-debit." },
      { id: "apy-myscheme", title: "Atal Pension Yojana", publisher: "myScheme, Government of India", url: "https://myscheme.gov.in/schemes/apy", kind: "official-listing", supports: "Scheme summary for savings account holders aged 18\u201340 who are not income-tax payers." }
    ],
    application: {
      portal: { code: "OTHER", name: "Your bank or post office branch", url: "https://pfrda.org.in/web/pfrda/schemes/atal-pension-yojana-apy" },
      windows: [],
      rolling: { sourceId: "apy-pfrda", checkedOn: CHECKED, note: "You can join at any time while you are aged 18 to 40." }
    },
    lastVerified: CHECKED,
    verificationNote: "Eligibility and benefit range confirmed from PFRDA and PIB.",
    deadlineNote: "You can join at any time between ages 18 and 40."
  },
  // ───────────────────────────── SENIOR CITIZENS ─────────────────────────────
  {
    id: "nsap-ignoaps",
    name: "Indira Gandhi National Old Age Pension Scheme (IGNOAPS) \u2013 NSAP",
    shortName: "Old Age Pension (IGNOAPS)",
    level: "central",
    department: "Ministry of Rural Development (National Social Assistance Programme)",
    category: "senior",
    description: "A non-contributory monthly pension for senior citizens from Below Poverty Line households. States usually add their own top-up.",
    intendedFor: "Citizens aged 60 or above living Below the Poverty Line.",
    benefit: {
      text: "Central contribution of \u20B9200 per month (age 60\u201379) and \u20B9500 per month (80 and above). Your state may add its own amount.",
      sourceId: "nsap-myscheme",
      status: "verified"
    },
    relevance: [
      { field: "age", op: "gte", value: 60 }
    ],
    criteria: [
      { id: "age", label: "Aged 60 years or above", rule: { field: "age", op: "gte", value: 60 }, sourceId: "nsap-myscheme", status: "verified" },
      { id: "bpl", label: "Belongs to a Below Poverty Line (BPL) household", rule: { field: "bplCard", op: "eq", value: "yes" }, sourceId: "nsap-myscheme", status: "verified" }
    ],
    documents: [
      { id: "age", name: "Proof of age", why: "Confirms you are 60 or older.", requirement: "unconfirmed", sourceId: "nsap-myscheme", status: "reverify" },
      { id: "bpl", name: "BPL card / proof of BPL status", why: "Confirms BPL status.", requirement: "unconfirmed", sourceId: "nsap-myscheme", status: "reverify" },
      { id: "bank", name: "Bank or post office account details", why: "Pensions are usually paid into an account.", requirement: "unconfirmed", sourceId: "nsap-myscheme", status: "reverify" }
    ],
    steps: [
      { id: "elig", title: "Understand eligibility", detail: "Pensions under NSAP are implemented by your state, which also decides the application process and any top-up amount." },
      { id: "docs", title: "Collect required documents", detail: "Ask your local office which age and BPL proofs they accept." },
      { id: "portal", title: "Apply through your state", detail: "Apply at your state\u2019s social welfare / revenue office or the state\u2019s online services portal. NSAP\u2019s national portal lists state-wise information.", link: { label: "Open nsap.nic.in", url: "https://nsap.nic.in/" }, warning: "The application office differs by state. Confirm locally before travelling.", status: "reverify" },
      { id: "form", title: "Complete the application form", detail: "Fill in the state\u2019s pension application form." },
      { id: "upload", title: "Submit documents", detail: "Attach the age and BPL proofs your state asks for." },
      { id: "submit", title: "Submit and get an acknowledgement", detail: "Keep the acknowledgement slip." },
      { id: "track", title: "Track status", detail: "Ask the office where you applied, or use your state\u2019s portal. SevaPath cannot see your status." }
    ],
    applyUrl: "https://nsap.nic.in/",
    sources: [
      { id: "nsap-myscheme", title: "NSAP \u2013 Indira Gandhi National Old Age Pension Scheme", publisher: "myScheme, Government of India (Ministry of Rural Development)", url: "https://www.myscheme.gov.in/schemes/nsap-ignoaps", kind: "official-listing", supports: "BPL and age 60+; \u20B9200 per month up to 79 years and \u20B9500 thereafter." },
      { id: "nsap-portal", title: "National Social Assistance Programme portal", publisher: "Ministry of Rural Development", url: "https://nsap.nic.in/", kind: "official-portal", supports: "Programme portal with state-wise information." }
    ],
    application: {
      portal: { code: "OTHER", name: "Your state\u2019s pension office or portal", url: "https://nsap.nic.in/" },
      windows: [{ id: "all", label: "Applications", round: "all", checkedOn: CHECKED, note: "No application dates are published; states usually accept applications through the year. Confirm locally." }]
    },
    lastVerified: CHECKED,
    verificationNote: "Eligibility and central pension amount confirmed from myScheme. State top-ups and application offices are not covered by SevaPath.",
    deadlineNote: "No deadline; applications are accepted through the year by states."
  },
  {
    id: "ab-pmjay-vay-vandana",
    name: "Ayushman Bharat PM-JAY \u2013 Ayushman Vay Vandana (Senior citizens 70+)",
    shortName: "Ayushman Vay Vandana",
    level: "central",
    department: "National Health Authority, Ministry of Health and Family Welfare",
    category: "healthcare",
    description: "Free cashless hospital treatment for every Indian citizen aged 70 or above, regardless of income, under Ayushman Bharat PM-JAY.",
    intendedFor: "All senior citizens aged 70 years and above, irrespective of income.",
    benefit: {
      text: "Health cover of up to \u20B95 lakh per family per year for secondary and tertiary hospitalisation, with a separate Ayushman Vay Vandana card.",
      sourceId: "vv-pib",
      status: "verified"
    },
    relevance: [
      { field: "age", op: "gte", value: 60 }
    ],
    criteria: [
      { id: "age", label: "Aged 70 years or above", rule: { field: "age", op: "gte", value: 70 }, sourceId: "vv-faq", status: "verified" },
      { id: "income", label: "No income limit \u2013 eligible regardless of socio-economic status", sourceId: "vv-faq", status: "verified" }
    ],
    documents: [
      { id: "aadhaar", name: "Aadhaar", why: "Enrolment on the app/portal uses Aadhaar-based verification.", requirement: "unconfirmed", sourceId: "vv-faq", status: "reverify" },
      { id: "mobile", name: "Mobile number", why: "For OTP during enrolment.", requirement: "unconfirmed", sourceId: "vv-faq", status: "reverify" }
    ],
    steps: [
      { id: "elig", title: "Understand eligibility", detail: "If you are 70 or older, you are eligible regardless of income." },
      { id: "docs", title: "Keep Aadhaar and mobile ready", detail: "A family member can help you enrol using the operator option." },
      { id: "portal", title: "Enrol on the Ayushman App or portal", detail: "Apply for the Ayushman Vay Vandana card on the Ayushman App or beneficiary.nha.gov.in.", link: { label: "Open beneficiary.nha.gov.in", url: "https://beneficiary.nha.gov.in/" }, sourceId: "vv-faq", status: "verified" },
      { id: "form", title: "Complete enrolment", detail: "Follow the on-screen steps to verify identity and add details." },
      { id: "upload", title: "Download your card", detail: "A distinct Ayushman card is issued to eligible senior citizens.", sourceId: "vv-faq", status: "verified" },
      { id: "submit", title: "Use the card at empanelled hospitals", detail: "Show the card at a PM-JAY empanelled hospital for cashless treatment." },
      { id: "track", title: "Check your card status", detail: "Use the same app or portal. SevaPath cannot see your card status.", link: { label: "Open beneficiary.nha.gov.in", url: "https://beneficiary.nha.gov.in/" } }
    ],
    applyUrl: "https://beneficiary.nha.gov.in/",
    sources: [
      { id: "vv-faq", title: "FAQs related to the benefits for senior citizens under AB-PMJAY", publisher: "National Health Authority", url: "https://www.nha.gov.in/img/resources/English_FAQs_related_to_the_benefits_for_senior_citizens.pdf", kind: "primary", supports: "All aged 70+ eligible regardless of economic status; \u20B95 lakh; distinct card; enrol via portal and Ayushman App." },
      { id: "vv-pib", title: "Ayushman Vay Vandana \u2013 PIB release", publisher: "Press Information Bureau, Ministry of Health and Family Welfare", url: "https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=2099545", kind: "primary", supports: "Expansion on 29 Oct 2024 to all senior citizens 70+ with \u20B95 lakh per year cover." },
      { id: "vv-rs", title: "Rajya Sabha unstarred question on Ayushman Vay Vandana (11 Feb 2025)", publisher: "Rajya Sabha, Parliament of India", url: "https://rsdebate.nic.in/bitstream/123456789/758871/1/PQ_267_11022025_U903_p367_p370.pdf", kind: "primary", supports: "Enrolment is a continuous process allowing registration throughout the year, via the Ayushman App and beneficiary.nha.gov.in." },
      { id: "vv-portal", title: "Ayushman Bharat beneficiary portal", publisher: "National Health Authority", url: "https://beneficiary.nha.gov.in/", kind: "official-portal", supports: "Enrolment for the Ayushman Vay Vandana card." }
    ],
    application: {
      portal: { code: "OTHER", name: "Ayushman App / beneficiary portal", url: "https://beneficiary.nha.gov.in/" },
      windows: [],
      rolling: { sourceId: "vv-rs", checkedOn: CHECKED, note: "Enrolment is a continuous process with registration throughout the year (Rajya Sabha answer, Feb 2025)." }
    },
    lastVerified: CHECKED,
    verificationNote: "Confirmed from National Health Authority FAQs and PIB.",
    deadlineNote: "Enrolment is open throughout the year."
  },
  // ───────────────────────────── DISABILITY ─────────────────────────────
  {
    id: "nsap-igndps",
    name: "Indira Gandhi National Disability Pension Scheme (IGNDPS) \u2013 NSAP",
    shortName: "Disability Pension (IGNDPS)",
    level: "central",
    department: "Ministry of Rural Development (National Social Assistance Programme)",
    category: "disability",
    description: "A monthly pension for adults with severe disability, under the National Social Assistance Programme and implemented by states.",
    intendedFor: "Persons aged 18 or above with 80% or more disability.",
    benefit: {
      text: "Central contribution of \u20B9300 per month up to age 80 and \u20B9500 per month after that. Your state may add its own amount.",
      sourceId: "igndps-assam",
      status: "reverify"
    },
    relevance: [
      { field: "disability", op: "in", value: ["lt40", "40to79", "80plus"] }
    ],
    criteria: [
      { id: "age", label: "Aged 18 years or above", rule: { field: "age", op: "gte", value: 18 }, sourceId: "igndps-assam", status: "verified" },
      { id: "dis", label: "Disability of 80% or more", rule: { field: "disability", op: "eq", value: "80plus" }, sourceId: "igndps-assam", status: "verified" },
      { id: "bpl", label: "Belongs to a Below Poverty Line household (NSAP pensions are for BPL households)", rule: { field: "bplCard", op: "eq", value: "yes" }, sourceId: "nsap-portal-d", status: "reverify" }
    ],
    documents: [
      { id: "udid", name: "Disability certificate (or UDID card) showing 80% or more", why: "Confirms the disability percentage.", requirement: "unconfirmed", sourceId: "nsap-portal-d", status: "reverify" },
      { id: "bpl", name: "BPL card / proof of BPL status", why: "Confirms BPL status.", requirement: "unconfirmed", sourceId: "nsap-portal-d", status: "reverify" },
      { id: "bank", name: "Bank or post office account details", why: "Pensions are usually paid into an account.", requirement: "unconfirmed", sourceId: "nsap-portal-d", status: "reverify" }
    ],
    steps: [
      { id: "elig", title: "Understand eligibility", detail: "The 80% threshold is set nationally; your state may run additional disability pensions with different thresholds." },
      { id: "docs", title: "Collect required documents", detail: "Get a disability certificate from a government medical authority if you do not have one." },
      { id: "portal", title: "Apply through your state", detail: "Apply at your state\u2019s social welfare office or online services portal.", link: { label: "Open nsap.nic.in", url: "https://nsap.nic.in/" }, warning: "The application office differs by state. Confirm locally.", status: "reverify" },
      { id: "form", title: "Complete the application form", detail: "Fill in the state\u2019s pension form." },
      { id: "upload", title: "Submit documents", detail: "Attach your disability and BPL proofs." },
      { id: "submit", title: "Submit and get an acknowledgement", detail: "Keep the acknowledgement slip." },
      { id: "track", title: "Track status", detail: "Ask the office where you applied. SevaPath cannot see your status." }
    ],
    applyUrl: "https://nsap.nic.in/",
    sources: [
      { id: "igndps-assam", title: "NSAP pensions \u2013 who is eligible and pension amount", publisher: "Panchayat & Rural Development Department, Government of Assam", url: "https://pnrd.assam.gov.in/taxonomy/term/5023", kind: "primary", supports: "IGNDPS: minimum age 18, minimum 80% disability, \u20B9300 up to 80 years and \u20B9500 afterwards (state government summary of the national scheme)." },
      { id: "nsap-portal-d", title: "National Social Assistance Programme portal", publisher: "Ministry of Rural Development", url: "https://nsap.nic.in/", kind: "official-portal", supports: "Programme portal; NSAP pensions target BPL households." }
    ],
    application: {
      portal: { code: "OTHER", name: "Your state\u2019s pension office or portal", url: "https://nsap.nic.in/" },
      windows: [{ id: "all", label: "Applications", round: "all", checkedOn: CHECKED, note: "No application dates are published; confirm with your state." }]
    },
    lastVerified: CHECKED,
    verificationNote: "Age and disability threshold confirmed from a state government summary. The pension amount and BPL condition should be confirmed with your state.",
    deadlineNote: "No deadline; applications are accepted through the year by states."
  }
];
var SCHEME_MAP = Object.fromEntries(SCHEMES.map((s) => [s.id, s]));
var DATASET_INFO = {
  checkedOn: CHECKED,
  count: SCHEMES.length,
  mode: "Manually verified demonstration dataset (not live retrieval)"
};

// shared/types.ts
var INCOME_BANDS = {
  lt1: [0, 1],
  "1to2.5": [1, 2.5],
  "2.5to4.5": [2.5, 4.5],
  "4.5to8": [4.5, 8],
  gt8: [8, Infinity]
};

// shared/eligibility.ts
function isUnknown(v) {
  return v === void 0 || v === null || v === "" || v === "skip";
}
function evaluateRule(rule, profile) {
  const raw = profile[rule.field];
  if (isUnknown(raw)) return "unknown";
  switch (rule.op) {
    case "eq":
      return raw === rule.value ? "met" : "unmet";
    case "neq":
      return raw !== rule.value ? "met" : "unmet";
    case "in":
      return rule.value.includes(raw) ? "met" : "unmet";
    case "nin":
      return rule.value.includes(raw) ? "unmet" : "met";
    case "gte":
      return Number(raw) >= rule.value ? "met" : "unmet";
    case "lte":
      return Number(raw) <= rule.value ? "met" : "unmet";
    case "incomeLte": {
      const band = INCOME_BANDS[raw];
      if (!band) return "unknown";
      const [lo, hi] = band;
      if (hi <= rule.value) return "met";
      if (lo >= rule.value) return "unmet";
      return "unknown";
    }
    default:
      return "unknown";
  }
}
function evaluateCriterion(c, profile) {
  if (!c.rule) return { id: c.id, result: "unknown" };
  let result = evaluateRule(c.rule, profile);
  if (result === "unmet" && c.soft) result = "unknown";
  const missingField = result === "unknown" && isUnknown(profile[c.rule.field]) ? c.rule.field : void 0;
  return { id: c.id, result, missingField };
}
var INFORMATIONAL = /* @__PURE__ */ new Set(["ab-pmjay-vay-vandana:income"]);
function evaluateScheme(scheme, profile) {
  const relevant = scheme.relevance.some((r2) => evaluateRule(r2, profile) === "met") && (scheme.relevanceRequires ?? []).every((r2) => evaluateRule(r2, profile) !== "unmet");
  const criteria = scheme.criteria.map(
    (c) => INFORMATIONAL.has(`${scheme.id}:${c.id}`) ? { id: c.id, result: "met" } : evaluateCriterion(c, profile)
  );
  if (scheme.level === "state" && scheme.state && !isUnknown(profile.state) && profile.state !== scheme.state) {
    const stateCrit = scheme.criteria.find((c) => c.rule?.field === "state");
    if (!stateCrit) criteria.push({ id: "_state", result: "unmet" });
  }
  const unmet = criteria.some((c) => c.result === "unmet");
  const unknown = criteria.some((c) => c.result === "unknown");
  const unverified = scheme.criteria.some((c) => c.status !== "verified");
  let bucket;
  if (unmet) bucket = "not_applicable";
  else if (unknown || unverified) bucket = "needs_info";
  else bucket = "applicable";
  const missingFields = Array.from(
    new Set(criteria.map((c) => c.missingField).filter(Boolean))
  );
  return {
    schemeId: scheme.id,
    bucket,
    relevant,
    focus: matchesNeed(scheme, profile),
    criteria,
    met: criteria.filter((c) => c.result === "met").length,
    total: criteria.length,
    missingFields
  };
}
function matchesNeed(scheme, profile) {
  const need = profile.need;
  if (isUnknown(need) || need === "any") return true;
  return String(need).split(",").includes(scheme.category);
}
function evaluateAll(schemes, profile) {
  return schemes.map((s) => evaluateScheme(s, profile));
}

// shared/applicationStatus.ts
var FRESHNESS_DAYS = 30;
var CLOSING_SOON_DAYS = 14;
var RECENTLY_CLOSED_DAYS = 120;
var IST_OFFSET_MS = 5.5 * 60 * 60 * 1e3;
var DAY = 24 * 60 * 60 * 1e3;
function ymd(s) {
  const [y, m, d] = s.split("-").map(Number);
  return [y, m - 1, d];
}
function istStartOfDay(date) {
  const [y, m, d] = ymd(date);
  return Date.UTC(y, m, d, 0, 0, 0) - IST_OFFSET_MS;
}
function istEndOfDay(date) {
  return istStartOfDay(date) + DAY - 1e3;
}
function istToday(now = Date.now()) {
  return new Date(now + IST_OFFSET_MS).toISOString().slice(0, 10);
}
function istDaysUntil(date, now = Date.now()) {
  return Math.round((istStartOfDay(date) - istStartOfDay(istToday(now))) / DAY);
}
function windowStatus(w, now = Date.now()) {
  const opens = w.opens ? istStartOfDay(w.opens) : null;
  const closes = w.closes ? istEndOfDay(w.closes) : null;
  if (opens !== null && now < opens) return "upcoming";
  if (closes !== null && now > closes) return "closed";
  if (closes !== null) return "ongoing";
  if (opens !== null) return "ongoing";
  return "not_announced";
}
function applicableWindows(scheme, profile) {
  return scheme.application.windows.filter((w) => !w.categories || !profile.category || profile.category === "skip" || w.categories.includes(profile.category));
}
function isStale(checkedOn, now) {
  return istDaysUntil(checkedOn, now) < -FRESHNESS_DAYS;
}
function schemeStatus(scheme, profile = {}, now = Date.now()) {
  const app = scheme.application;
  const base = { closingSoon: false, recentlyClosed: false, rolling: false };
  if (app.rolling) {
    if (isStale(app.rolling.checkedOn, now)) return { ...base, status: "stale", rolling: true, checkedOn: app.rolling.checkedOn, sourceId: app.rolling.sourceId, windows: [] };
    return { ...base, status: "ongoing", rolling: true, checkedOn: app.rolling.checkedOn, sourceId: app.rolling.sourceId, windows: [] };
  }
  const ws = applicableWindows(scheme, profile).map((w) => ({
    window: w,
    status: isStale(w.checkedOn, now) ? "stale" : windowStatus(w, now)
  }));
  const primary = ws.filter((x) => x.window.round !== "renewal");
  const pool = primary.length ? primary : ws;
  const pick = (st, by) => pool.filter((x) => x.status === st).sort((a, b) => by(a.window) - by(b.window))[0];
  const ongoing = pick("ongoing", (w) => w.closes ? istEndOfDay(w.closes) : Infinity);
  if (ongoing) {
    const daysLeft = ongoing.window.closes ? istDaysUntil(ongoing.window.closes, now) : void 0;
    return { ...base, status: "ongoing", window: ongoing.window, keyDate: ongoing.window.closes, daysLeft, closingSoon: daysLeft !== void 0 && daysLeft <= CLOSING_SOON_DAYS, checkedOn: ongoing.window.checkedOn, sourceId: ongoing.window.sourceId, windows: ws };
  }
  const upcoming = pick("upcoming", (w) => istStartOfDay(w.opens));
  if (upcoming) {
    return { ...base, status: "upcoming", window: upcoming.window, keyDate: upcoming.window.opens, daysLeft: istDaysUntil(upcoming.window.opens, now), checkedOn: upcoming.window.checkedOn, sourceId: upcoming.window.sourceId, windows: ws };
  }
  const stale = pool.find((x) => x.status === "stale");
  if (stale) return { ...base, status: "stale", window: stale.window, checkedOn: stale.window.checkedOn, sourceId: stale.window.sourceId, windows: ws };
  const closed = pick("closed", (w) => -istEndOfDay(w.closes));
  if (closed) {
    const ago = -istDaysUntil(closed.window.closes, now);
    return { ...base, status: "closed", window: closed.window, keyDate: closed.window.closes, recentlyClosed: ago <= RECENTLY_CLOSED_DAYS, checkedOn: closed.window.checkedOn, sourceId: closed.window.sourceId, windows: ws };
  }
  const na = pool[0];
  return { ...base, status: "not_announced", window: na?.window, checkedOn: na?.window.checkedOn ?? scheme.lastVerified, sourceId: na?.window.sourceId, windows: ws };
}

// shared/questions.ts
var INDIAN_STATES = [
  "Karnataka",
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry"
];
var YN = ["yes", "no"];
var female = (p) => p.gender === "female";
var studying = (p) => p.occupation === "student" || isUnknown(p.occupation);
var QUESTIONS = {
  need: { field: "need", kind: "choice", options: ["education", "women", "agriculture", "employment", "healthcare", "senior", "disability", "any"] },
  occupation: { field: "occupation", kind: "choice", options: ["student", "farmer", "unemployed", "unorganised", "salaried", "homemaker", "retired"] },
  state: { field: "state", kind: "state" },
  age: { field: "age", kind: "number" },
  gender: { field: "gender", kind: "choice", options: ["female", "male", "other"] },
  educationLevel: {
    field: "educationLevel",
    kind: "choice",
    options: ["school", "class12", "diploma", "ug", "pg", "graduate_done", "diploma_done", "none"],
    askIf: (p) => studying(p) || p.occupation === "unemployed"
  },
  courseType: { field: "courseType", kind: "choice", options: ["technical", "general", "medical", "other"], askIf: (p) => ["diploma", "ug", "pg"].includes(p.educationLevel ?? "") },
  aicteInstitution: { field: "aicteInstitution", kind: "choice", options: YN, askIf: (p) => p.courseType === "technical" },
  yearOfStudy: { field: "yearOfStudy", kind: "choice", options: ["first", "lateral_second", "later"], askIf: (p) => p.courseType === "technical" },
  regularCourse: { field: "regularCourse", kind: "choice", options: YN, askIf: (p) => ["ug", "pg"].includes(p.educationLevel ?? "") },
  class12Top20: { field: "class12Top20", kind: "choice", options: YN, askIf: (p) => ["ug", "pg"].includes(p.educationLevel ?? "") },
  otherScholarship: { field: "otherScholarship", kind: "choice", options: YN, askIf: (p) => p.occupation === "student" },
  incomeBand: { field: "incomeBand", kind: "choice", options: ["lt1", "1to2.5", "2.5to4.5", "4.5to8", "gt8"] },
  category: { field: "category", kind: "choice", options: ["sc", "st", "obc", "general", "minority"], sensitive: true },
  incomeTaxPayer: { field: "incomeTaxPayer", kind: "choice", options: YN },
  landOwner: { field: "landOwner", kind: "choice", options: YN, askIf: (p) => p.occupation === "farmer" || isUnknown(p.occupation) },
  excludedPost: { field: "excludedPost", kind: "choice", options: YN, askIf: (p) => p.landOwner === "yes" },
  pregnancy: { field: "pregnancy", kind: "choice", options: ["pregnant", "recent_birth", "no"], askIf: (p) => female(p) && p.occupation !== "student" && (isUnknown(p.age) || p.age >= 18 && p.age <= 50) },
  childOrder: { field: "childOrder", kind: "choice", options: ["first", "second_girl", "other"], askIf: (p) => ["pregnant", "recent_birth"].includes(p.pregnancy ?? "") },
  bplCard: { field: "bplCard", kind: "choice", options: YN },
  rationHead: { field: "rationHead", kind: "choice", options: YN, askIf: (p) => female(p) && p.state === "Karnataka" },
  gstFiler: { field: "gstFiler", kind: "choice", options: YN, askIf: (p) => p.rationHead === "yes" },
  disability: { field: "disability", kind: "choice", options: ["none", "lt40", "40to79", "80plus"], sensitive: true },
  unemployed180: { field: "unemployed180", kind: "choice", options: YN, askIf: (p) => p.occupation === "unemployed" },
  savingsAccount: { field: "savingsAccount", kind: "choice", options: YN, askIf: (p) => !isUnknown(p.age) && p.age >= 18 && p.age <= 40 },
  girlsLe2: { field: "girlsLe2", kind: "choice", options: YN, askIf: (p) => female(p) && p.courseType === "technical" }
};

// shared/parser.ts
var has = (t, words) => words.some((w) => t.includes(w));
var STATE_ALIASES = {
  Karnataka: ["karnataka", "bengaluru", "bangalore", "mysuru", "mysore", "hubli", "mangaluru", "\u0915\u0930\u094D\u0928\u093E\u091F\u0915", "\u0C95\u0CB0\u0CCD\u0CA8\u0CBE\u0C9F\u0C95", "\u0B95\u0BB0\u0BCD\u0BA8\u0BBE\u0B9F\u0B95", "\u0C15\u0C30\u0C4D\u0C23\u0C3E\u0C1F\u0C15", "\u0D15\u0D7C\u0D23\u0D3E\u0D1F\u0D15"],
  "Tamil Nadu": ["tamil nadu", "tamilnadu", "chennai", "\u0924\u092E\u093F\u0932\u0928\u093E\u0921\u0941", "\u0CA4\u0CAE\u0CBF\u0CB3\u0CC1\u0CA8\u0CBE\u0CA1\u0CC1", "\u0BA4\u0BAE\u0BBF\u0BB4\u0BCD\u0BA8\u0BBE\u0B9F\u0BC1", "\u0C24\u0C2E\u0C3F\u0C33\u0C28\u0C3E\u0C21\u0C41", "\u0D24\u0D2E\u0D3F\u0D34\u0D4D\u0D28\u0D3E\u0D1F\u0D4D"],
  Kerala: ["kerala", "\u0915\u0947\u0930\u0932", "\u0C95\u0CC7\u0CB0\u0CB3", "\u0B95\u0BC7\u0BB0\u0BB3\u0BBE", "\u0C15\u0C47\u0C30\u0C33", "\u0D15\u0D47\u0D30\u0D33"],
  Telangana: ["telangana", "hyderabad", "\u0924\u0947\u0932\u0902\u0917\u093E\u0928\u093E", "\u0CA4\u0CC6\u0CB2\u0C82\u0C97\u0CBE\u0CA3", "\u0BA4\u0BC6\u0BB2\u0B99\u0BCD\u0B95\u0BBE\u0BA9\u0BBE", "\u0C24\u0C46\u0C32\u0C02\u0C17\u0C3E\u0C23", "\u0D24\u0D46\u0D32\u0D19\u0D4D\u0D15\u0D3E\u0D28"],
  "Andhra Pradesh": ["andhra", "\u0906\u0902\u0927\u094D\u0930", "\u0C86\u0C82\u0CA7\u0CCD\u0CB0", "\u0B86\u0BA8\u0BCD\u0BA4\u0BBF\u0BB0", "\u0C06\u0C02\u0C27\u0C4D\u0C30", "\u0D06\u0D28\u0D4D\u0D27\u0D4D\u0D30"],
  Maharashtra: ["maharashtra", "mumbai", "pune", "\u092E\u0939\u093E\u0930\u093E\u0937\u094D\u091F\u094D\u0930"],
  "Uttar Pradesh": ["uttar pradesh", "\u0909\u0924\u094D\u0924\u0930 \u092A\u094D\u0930\u0926\u0947\u0936", "lucknow"],
  Bihar: ["bihar", "\u092C\u093F\u0939\u093E\u0930"],
  Delhi: ["delhi", "\u0926\u093F\u0932\u094D\u0932\u0940"]
};
function parseSituation(input) {
  const t = ` ${input.toLowerCase()} `;
  const p = {};
  let mentionsDisability = false;
  for (const [state, aliases] of Object.entries(STATE_ALIASES)) {
    if (has(t, aliases)) {
      p.state = state;
      break;
    }
  }
  if (!p.state) {
    const s = INDIAN_STATES.find((st) => t.includes(st.toLowerCase()));
    if (s) p.state = s;
  }
  if (has(t, ["farmer", "farming", "kisan", "agricultur", "\u0915\u093F\u0938\u093E\u0928", "\u0916\u0947\u0924\u0940", "\u0CB0\u0CC8\u0CA4", "\u0C95\u0CC3\u0CB7\u0CBF", "\u0BB5\u0BBF\u0BB5\u0B9A\u0BBE\u0BAF", "\u0C30\u0C48\u0C24\u0C41", "\u0C35\u0C4D\u0C2F\u0C35\u0C38\u0C3E\u0C2F", "\u0D15\u0D7C\u0D37\u0D15", "\u0D15\u0D43\u0D37\u0D3F"])) p.occupation = "farmer";
  else if (has(t, ["student", "studying", "college", "engineering", "b.tech", "btech", " b.e", "degree course", "scholarship", "\u091B\u093E\u0924\u094D\u0930", "\u0935\u093F\u0926\u094D\u092F\u093E\u0930\u094D\u0925\u0940", "\u092A\u0922\u093C", "\u0CB5\u0CBF\u0CA6\u0CCD\u0CAF\u0CBE\u0CB0\u0CCD\u0CA5\u0CBF", "\u0C93\u0CA6\u0CC1", "\u0BAE\u0BBE\u0BA3\u0BB5", "\u0BAA\u0B9F\u0BBF\u0B95\u0BCD", "\u0C35\u0C3F\u0C26\u0C4D\u0C2F\u0C3E\u0C30\u0C4D\u0C25\u0C3F", "\u0C1A\u0C26\u0C41\u0C35\u0C41", "\u0D35\u0D3F\u0D26\u0D4D\u0D2F\u0D3E\u0D7C\u0D24\u0D4D\u0D25\u0D3F", "\u0D2A\u0D20\u0D3F\u0D15\u0D4D"])) p.occupation = "student";
  else if (has(t, ["unemployed", "no job", "jobless", "looking for a job", "looking for work", "\u092C\u0947\u0930\u094B\u091C\u0917\u093E\u0930", "\u0928\u094C\u0915\u0930\u0940 \u0928\u0939\u0940\u0902", "\u0CA8\u0CBF\u0CB0\u0CC1\u0CA6\u0CCD\u0CAF\u0CCB\u0C97", "\u0BB5\u0BC7\u0BB2\u0BC8\u0BAF\u0BBF\u0BB2\u0BCD\u0BB2\u0BBE", "\u0C28\u0C3F\u0C30\u0C41\u0C26\u0C4D\u0C2F\u0C4B\u0C17", "\u0D24\u0D4A\u0D34\u0D3F\u0D32\u0D3F\u0D32\u0D4D\u0D32\u0D3E"])) p.occupation = "unemployed";
  else if (has(t, ["retired", "pensioner", "\u0938\u0947\u0935\u093E\u0928\u093F\u0935\u0943\u0924\u094D\u0924", "\u0CA8\u0CBF\u0CB5\u0CC3\u0CA4\u0CCD\u0CA4", "\u0B93\u0BAF\u0BCD\u0BB5\u0BC1", "\u0C2A\u0C26\u0C35\u0C40 \u0C35\u0C3F\u0C30\u0C2E\u0C23", "\u0D35\u0D3F\u0D30\u0D2E\u0D3F\u0D1A\u0D4D\u0D1A"])) p.occupation = "retired";
  else if (has(t, ["homemaker", "housewife", "\u0917\u0943\u0939\u093F\u0923\u0940", "\u0C97\u0CC3\u0CB9\u0CBF\u0CA3\u0CBF", "\u0B87\u0BB2\u0BCD\u0BB2\u0BA4\u0BCD\u0BA4\u0BB0\u0B9A\u0BBF", "\u0C17\u0C43\u0C39\u0C3F\u0C23\u0C3F", "\u0D35\u0D40\u0D1F\u0D4D\u0D1F\u0D2E\u0D4D\u0D2E"])) p.occupation = "homemaker";
  else if (has(t, ["daily wage", "labourer", "laborer", "construction worker", "street vendor", "domestic worker", "\u092E\u091C\u0926\u0942\u0930", "\u0C95\u0CC2\u0CB2\u0CBF", "\u0B95\u0BC2\u0BB2\u0BBF", "\u0C15\u0C42\u0C32\u0C40", "\u0D15\u0D42\u0D32\u0D3F"])) p.occupation = "unorganised";
  if (has(t, [" woman", " women", " girl", " female", " mother", "pregnant", " wife", "widow", " she ", " her ", "\u092E\u0939\u093F\u0932\u093E", "\u0932\u0921\u093C\u0915\u0940", "\u0917\u0930\u094D\u092D\u0935\u0924\u0940", "\u092E\u093E\u0901", "\u0CAE\u0CB9\u0CBF\u0CB3\u0CC6", "\u0CB9\u0CC1\u0CA1\u0CC1\u0C97\u0CBF", "\u0C97\u0CB0\u0CCD\u0CAD\u0CBF\u0CA3\u0CBF", "\u0BAA\u0BC6\u0BA3\u0BCD", "\u0B95\u0BB0\u0BCD\u0BAA\u0BCD\u0BAA", "\u0C2E\u0C39\u0C3F\u0C33", "\u0C05\u0C2E\u0C4D\u0C2E\u0C3E\u0C2F\u0C3F", "\u0C17\u0C30\u0C4D\u0C2D\u0C3F\u0C23", "\u0D38\u0D4D\u0D24\u0D4D\u0D30\u0D40", "\u0D2A\u0D46\u0D7A", "\u0D17\u0D7C\u0D2D\u0D3F\u0D23\u0D3F"])) p.gender = "female";
  else if (has(t, [" boy", " male", " man ", " son ", " husband", "\u0932\u0921\u093C\u0915\u093E", "\u092A\u0941\u0930\u0941\u0937", "\u0CB9\u0CC1\u0CA1\u0CC1\u0C97", "\u0B86\u0BA3\u0BCD", "\u0C05\u0C2C\u0C4D\u0C2C\u0C3E\u0C2F\u0C3F", "\u0D06\u0D7A"])) p.gender = "male";
  const ageMatch = t.match(/(\d{1,3})\s*-?\s*(?:years?|yrs?|yr|year-old|y\/o|साल|वर्ष|ಹರೆಯ|ವರ್ಷ|வயது|ஆண்டு|సంవత్సర|ఏళ్ల|വയസ്സ|വയസ്)/) || t.match(/(?:aged|age is|age:|age|my age|i am|i'm|im|मेरी उम्र|उम्र|ವಯಸ್ಸು|வயது|వయస్సు|പ്രായം)\s*(?:is\s*)?(\d{1,3})\b/);
  if (ageMatch) {
    const n = parseInt(ageMatch[1], 10);
    if (n >= 10 && n <= 110) p.age = n;
  }
  if (!p.age && has(t, ["senior citizen", "old age", "\u0935\u0930\u093F\u0937\u094D\u0920 \u0928\u093E\u0917\u0930\u093F\u0915", "\u0CB9\u0CBF\u0CB0\u0CBF\u0CAF \u0CA8\u0CBE\u0C97\u0CB0\u0CBF\u0C95", "\u0BAE\u0BC2\u0BA4\u0BCD\u0BA4 \u0B95\u0BC1\u0B9F\u0BBF\u0BAE\u0B95\u0BCD", "\u0C35\u0C43\u0C26\u0C4D\u0C27", "\u0D2E\u0D41\u0D24\u0D3F\u0D7C\u0D28\u0D4D\u0D28 \u0D2A\u0D57\u0D30"])) {
  }
  if (has(t, ["engineering", "b.tech", "btech", " b.e ", " b.e.", "be degree", "b.e student", "\u092C\u0940.\u091F\u0947\u0915", "\u092C\u0940\u091F\u0947\u0915", "\u092C\u0940.\u0908", "\u0CAC\u0CBF.\u0C87", "\u0CAC\u0CBF\u0C87", "\u0907\u0902\u091C\u0940\u0928\u093F\u092F\u0930\u093F\u0902\u0917", "\u0C8E\u0C82\u0C9C\u0CBF\u0CA8\u0CBF\u0CAF\u0CB0\u0CBF\u0C82\u0C97\u0CCD", "\u0C87\u0C82\u0C9C\u0CBF\u0CA8\u0CBF\u0CAF\u0CB0\u0CBF\u0C82\u0C97\u0CCD", "\u0BAA\u0BCA\u0BB1\u0BBF\u0BAF\u0BBF\u0BAF\u0BB2\u0BCD", "\u0C07\u0C02\u0C1C\u0C28\u0C40\u0C30\u0C3F\u0C02\u0C17\u0C4D", "\u0D0E\u0D1E\u0D4D\u0D1A\u0D3F\u0D28\u0D40\u0D2F\u0D31\u0D3F\u0D02\u0D17\u0D4D"])) {
    p.courseType = "technical";
    if (p.occupation === "student" || !p.occupation) p.educationLevel = "ug";
  }
  if (has(t, ["diploma", "polytechnic", "\u0921\u093F\u092A\u094D\u0932\u094B\u092E\u093E", "\u0CA1\u0CBF\u0CAA\u0CCD\u0CB2\u0CCA\u0CAE\u0CBE", "\u0B9F\u0BBF\u0BAA\u0BCD\u0BB3\u0BAE\u0BCB", "\u0C21\u0C3F\u0C2A\u0C4D\u0C32\u0C4A\u0C2E\u0C3E", "\u0D21\u0D3F\u0D2A\u0D4D\u0D32\u0D4B\u0D2E"])) {
    p.educationLevel = p.occupation === "unemployed" ? "diploma_done" : "diploma";
  }
  if (has(t, ["graduate", "graduated", "completed my degree", "finished my degree", "\u0938\u094D\u0928\u093E\u0924\u0915", "\u0CAA\u0CA6\u0CB5\u0CC0\u0CA7\u0CB0", "\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BBE\u0BB0\u0BBF", "\u0C2A\u0C1F\u0C4D\u0C1F\u0C2D\u0C26\u0C4D\u0C30\u0C41", "\u0D2C\u0D3F\u0D30\u0D41\u0D26\u0D27\u0D3E\u0D30\u0D3F"])) {
    if (p.occupation === "unemployed" || !p.occupation) p.educationLevel = "graduate_done";
  }
  if (/\b(b\.?\s?com|b\.?\s?sc|b\.a\.?|ba\b|bca|bba|b\.?\s?pharm|mbbs|bds|b\.?\s?ed|llb|nursing|degree|undergraduate|ug)\b/.test(t) && !p.educationLevel && p.occupation !== "unemployed") p.educationLevel = "ug";
  if (/(^|[^a-z'])(m\.?\s?tech|m\.\s?sc|msc|m\.\s?com|mcom|mba|mca|m\.a\.?|postgraduate|post-graduate|pg)\b/.test(t) && p.occupation !== "unemployed") p.educationLevel = "pg";
  if (!p.courseType) {
    if (/\b(mbbs|bds|nursing|b\.?\s?pharm|medical|bams|bhms)\b/.test(t)) p.courseType = "medical";
    else if (/\b(b\.?\s?com|b\.?\s?sc|b\.a\.?|ba|bca|bba|arts|science|commerce)\b/.test(t)) p.courseType = "general";
  }
  if (/\b(distance|correspondence|open university)\b/.test(t)) p.regularCourse = "no";
  else if (/\bregular (course|college|student)\b/.test(t)) p.regularCourse = "yes";
  if (has(t, ["puc", "class 12", "12th", "pre-university", "intermediate", "class 11", "11th"])) {
    if (!p.educationLevel) p.educationLevel = "class12";
  }
  if (!p.occupation && ["class12", "diploma", "ug", "pg"].includes(p.educationLevel ?? "")) p.occupation = "student";
  if (has(t, ["lateral entry", "lateral"])) p.yearOfStudy = "lateral_second";
  else if (has(t, ["first year", "1st year", "1st-year", "first-year", "fresher", "\u092A\u094D\u0930\u0925\u092E \u0935\u0930\u094D\u0937", "\u092A\u0939\u0932\u0947 \u0938\u093E\u0932", "\u092A\u0939\u0932\u093E \u0938\u093E\u0932", "\u0CAE\u0CCA\u0CA6\u0CB2 \u0CB5\u0CB0\u0CCD\u0CB7", "\u0CAA\u0CCD\u0CB0\u0CA5\u0CAE \u0CB5\u0CB0\u0CCD\u0CB7", "\u0BAE\u0BC1\u0BA4\u0BB2\u0BCD \u0B86\u0BA3\u0BCD\u0B9F\u0BC1", "\u0C2E\u0C4A\u0C26\u0C1F\u0C3F \u0C38\u0C02\u0C35\u0C24\u0C4D\u0C38\u0C30", "\u0D12\u0D28\u0D4D\u0D28\u0D3E\u0D02 \u0D35\u0D7C\u0D37"])) p.yearOfStudy = "first";
  else if (/\b(2nd|second|3rd|third|4th|fourth|final|5th|fifth)[\s-]*(year|yr|sem)/.test(t) || has(t, ["\u0926\u094D\u0935\u093F\u0924\u0940\u092F \u0935\u0930\u094D\u0937", "\u0926\u0942\u0938\u0930\u0947 \u0938\u093E\u0932", "\u0924\u0943\u0924\u0940\u092F \u0935\u0930\u094D\u0937", "\u0905\u0902\u0924\u093F\u092E \u0935\u0930\u094D\u0937", "\u0C8E\u0CB0\u0CA1\u0CA8\u0CC7 \u0CB5\u0CB0\u0CCD\u0CB7", "\u0CAE\u0CC2\u0CB0\u0CA8\u0CC7 \u0CB5\u0CB0\u0CCD\u0CB7", "\u0C85\u0C82\u0CA4\u0CBF\u0CAE \u0CB5\u0CB0\u0CCD\u0CB7", "\u0B87\u0BB0\u0BA3\u0BCD\u0B9F\u0BBE\u0BAE\u0BCD \u0B86\u0BA3\u0BCD\u0B9F\u0BC1", "\u0C2E\u0C42\u0C21\u0C35 \u0C38\u0C02\u0C35\u0C24\u0C4D\u0C38\u0C30", "\u0C30\u0C46\u0C02\u0C21\u0C35 \u0C38\u0C02\u0C35\u0C24\u0C4D\u0C38\u0C30", "\u0D30\u0D23\u0D4D\u0D1F\u0D3E\u0D02 \u0D35\u0D7C\u0D37"])) p.yearOfStudy = "later";
  if (has(t, ["pregnant", "expecting a baby", "\u0917\u0930\u094D\u092D\u0935\u0924\u0940", "\u0C97\u0CB0\u0CCD\u0CAD\u0CBF\u0CA3\u0CBF", "\u0B95\u0BB0\u0BCD\u0BAA\u0BCD\u0BAA", "\u0C17\u0C30\u0C4D\u0C2D\u0C3F\u0C23", "\u0D17\u0D7C\u0D2D\u0D3F\u0D23\u0D3F"])) {
    p.pregnancy = "pregnant";
    p.gender = "female";
  } else if (has(t, ["gave birth", "new mother", "newborn", "delivered a baby"])) {
    p.pregnancy = "recent_birth";
    p.gender = "female";
  }
  if (has(t, ["first child", "first baby", "\u092A\u0939\u0932\u093E \u092C\u091A\u094D\u091A\u093E", "\u0CAE\u0CCA\u0CA6\u0CB2 \u0CAE\u0C97\u0CC1"])) p.childOrder = "first";
  const lakh = t.match(/(\d+(?:\.\d+)?)\s*(?:lakh|lakhs|lac|lacs|l\b|लाख|ಲಕ್ಷ|லட்சம்|లక్ష|ലക്ഷ)/);
  const rupees = t.match(/(?:₹|rs\.?|inr|rupees)\s*([\d,]{5,})/) || t.match(/\b(\d{1,2},\d{2},\d{3}|\d{6,7})\b(?=\s*(?:per year|a year|annual|yearly|income|rupees|rs))/);
  const incomeContext = has(t, ["income", "earn", "salary", "\u0906\u092F", "\u0906\u092E\u0926\u0928\u0940", "\u0C86\u0CA6\u0CBE\u0CAF", "\u0BB5\u0BB0\u0BC1\u0BAE\u0BBE\u0BA9", "\u0C06\u0C26\u0C3E\u0C2F", "\u0D35\u0D30\u0D41\u0D2E\u0D3E\u0D28"]);
  let lakhs = null;
  if (lakh && (incomeContext || /per (year|annum)|annual|yearly|a year/.test(t))) lakhs = parseFloat(lakh[1]);
  else if (rupees && incomeContext) lakhs = parseInt(rupees[1].replace(/,/g, ""), 10) / 1e5;
  if (lakhs !== null && lakhs > 0 && lakhs < 500) {
    p.incomeBand = lakhs <= 1 ? "lt1" : lakhs <= 2.5 ? "1to2.5" : lakhs <= 4.5 ? "2.5to4.5" : lakhs <= 8 ? "4.5to8" : "gt8";
  }
  if (/\b(sc|scheduled caste)\b/.test(t) || has(t, ["\u0905\u0928\u0941\u0938\u0942\u091A\u093F\u0924 \u091C\u093E\u0924\u093F", "\u0CAA\u0CB0\u0CBF\u0CB6\u0CBF\u0CB7\u0CCD\u0C9F \u0C9C\u0CBE\u0CA4\u0CBF", "\u0BA4\u0BBE\u0BB4\u0BCD\u0BA4\u0BCD\u0BA4\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F", "\u0C0E\u0C38\u0C4D\u0C38\u0C40", "\u0D2A\u0D1F\u0D4D\u0D1F\u0D3F\u0D15\u0D1C\u0D3E\u0D24\u0D3F"])) p.category = "sc";
  else if (/\b(st|scheduled tribe)\b/.test(t) || has(t, ["\u0905\u0928\u0941\u0938\u0942\u091A\u093F\u0924 \u091C\u0928\u091C\u093E\u0924\u093F", "\u0CAA\u0CB0\u0CBF\u0CB6\u0CBF\u0CB7\u0CCD\u0C9F \u0CAA\u0C82\u0C97\u0CA1", "\u0BAA\u0BB4\u0B99\u0BCD\u0B95\u0BC1\u0B9F\u0BBF", "\u0C0E\u0C38\u0C4D\u0C1F\u0C40", "\u0D2A\u0D1F\u0D4D\u0D1F\u0D3F\u0D15\u0D35\u0D7C\u0D17"])) p.category = "st";
  else if (/\b(obc|backward class|bc|cat(?:egory)?[\s-]*(?:1|i|2a|2b|3a|3b))\b/.test(t) || has(t, ["\u092A\u093F\u091B\u0921\u093C\u093E \u0935\u0930\u094D\u0917", "\u0CB9\u0CBF\u0C82\u0CA6\u0CC1\u0CB3\u0CBF\u0CA6 \u0CB5\u0CB0\u0CCD\u0C97"])) p.category = "obc";
  else if (/\b(general category|gm category|general merit|open category|gen category)\b/.test(t) || has(t, ["\u0938\u093E\u092E\u093E\u0928\u094D\u092F \u0935\u0930\u094D\u0917", "\u0CB8\u0CBE\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF \u0CB5\u0CB0\u0CCD\u0C97"])) p.category = "general";
  else if (/\b(minority|muslim|christian|sikh|jain|buddhist|parsi)\b/.test(t) || has(t, ["\u0905\u0932\u094D\u092A\u0938\u0902\u0916\u094D\u092F\u0915", "\u0C85\u0CB2\u0CCD\u0CAA\u0CB8\u0C82\u0C96\u0CCD\u0CAF\u0CBE\u0CA4"])) p.category = "minority";
  if (/\b(no|not|don't have|do not have)\s+(a\s+)?bpl\b/.test(t)) p.bplCard = "no";
  else if (has(t, [" bpl", "below poverty", "bpl card", "\u092C\u0940\u092A\u0940\u090F\u0932", "\u0CAC\u0CBF\u0CAA\u0CBF\u0C8E\u0CB2\u0CCD"])) p.bplCard = "yes";
  if (/\b(aicte[- ]approved|aicte approved|approved by aicte)\b/.test(t)) p.aicteInstitution = "yes";
  if (/\b(no other scholarship|not getting any scholarship|no scholarship now)\b/.test(t)) p.otherScholarship = "no";
  if (p.occupation === "farmer" && has(t, ["acre", "hectare", "my land", "own land", "own farm", "\u091C\u092E\u0940\u0928", "\u0C9C\u0CAE\u0CC0\u0CA8\u0CC1", "\u0C8E\u0C95\u0CB0\u0CC6", "\u0BA8\u0BBF\u0BB2\u0BAE\u0BCD", "\u0C2D\u0C42\u0C2E\u0C3F", "\u0D2D\u0D42\u0D2E\u0D3F"])) p.landOwner = "yes";
  if (has(t, ["head of the family", "head of family", "ration card in my name"])) p.rationHead = "yes";
  const needs = [];
  const NEED_WORDS = [
    ["education", ["scholarship", "fees", "fee ", "tuition", "education", "studies", "college", "study", "\u091B\u093E\u0924\u094D\u0930\u0935\u0943\u0924\u094D\u0924\u093F", "\u092B\u093C\u0940\u0938", "\u092B\u0940\u0938", "\u092A\u0922\u093C\u093E\u0908", "\u0936\u093F\u0915\u094D\u0937\u093E", "\u0CB5\u0CBF\u0CA6\u0CCD\u0CAF\u0CBE\u0CB0\u0CCD\u0CA5\u0CBF\u0CB5\u0CC7\u0CA4\u0CA8", "\u0CB6\u0CC1\u0CB2\u0CCD\u0C95", "\u0C93\u0CA6\u0CBF", "\u0CB6\u0CBF\u0C95\u0CCD\u0CB7\u0CA3", "\u0B89\u0BA4\u0BB5\u0BBF\u0BA4\u0BCD\u0BA4\u0BCA\u0B95\u0BC8", "\u0B95\u0BB2\u0BCD\u0BB5\u0BBF", "\u0C38\u0C4D\u0C15\u0C3E\u0C32\u0C30\u0C4D\u200C\u0C37\u0C3F\u0C2A\u0C4D", "\u0C1A\u0C26\u0C41\u0C35\u0C41", "\u0C35\u0C3F\u0C26\u0C4D\u0C2F", "\u0D38\u0D4D\u0D15\u0D4B\u0D33\u0D7C\u0D37\u0D3F\u0D2A\u0D4D\u0D2A\u0D4D", "\u0D2A\u0D20\u0D28", "\u0D35\u0D3F\u0D26\u0D4D\u0D2F\u0D3E\u0D2D\u0D4D\u0D2F\u0D3E\u0D38"]],
    ["agriculture", ["farm", "crop", "kisan", "agricultur", "\u0915\u093F\u0938\u093E\u0928", "\u0916\u0947\u0924\u0940", "\u0CB0\u0CC8\u0CA4", "\u0C95\u0CC3\u0CB7\u0CBF", "\u0BB5\u0BBF\u0BB5\u0B9A\u0BBE\u0BAF", "\u0C30\u0C48\u0C24\u0C41", "\u0C35\u0C4D\u0C2F\u0C35\u0C38\u0C3E\u0C2F", "\u0D15\u0D7C\u0D37\u0D15", "\u0D15\u0D43\u0D37\u0D3F"]],
    ["employment", ["job", "employment", "unemploy", "work ", "allowance", "\u0928\u094C\u0915\u0930\u0940", "\u0930\u094B\u091C\u093C\u0917\u093E\u0930", "\u0930\u094B\u091C\u0917\u093E\u0930", "\u092C\u0947\u0930\u094B\u091C\u0917\u093E\u0930", "\u0C89\u0CA6\u0CCD\u0CAF\u0CCB\u0C97", "\u0CA8\u0CBF\u0CB0\u0CC1\u0CA6\u0CCD\u0CAF\u0CCB\u0C97", "\u0BB5\u0BC7\u0BB2\u0BC8", "\u0C09\u0C26\u0C4D\u0C2F\u0C4B\u0C17", "\u0D1C\u0D4B\u0D32\u0D3F", "\u0D24\u0D4A\u0D34\u0D3F\u0D7D"]],
    ["healthcare", ["hospital", "health", "treatment", "medical bill", "surgery", "\u0905\u0938\u094D\u092A\u0924\u093E\u0932", "\u0907\u0932\u093E\u091C", "\u0C86\u0CB8\u0CCD\u0CAA\u0CA4\u0CCD\u0CB0\u0CC6", "\u0C9A\u0CBF\u0C95\u0CBF\u0CA4\u0CCD\u0CB8\u0CC6", "\u0BAE\u0BB0\u0BC1\u0BA4\u0BCD\u0BA4\u0BC1\u0BB5\u0BAE\u0BA9\u0BC8", "\u0C06\u0C38\u0C41\u0C2A\u0C24\u0C4D\u0C30\u0C3F", "\u0D06\u0D36\u0D41\u0D2A\u0D24\u0D4D\u0D30\u0D3F"]],
    ["senior", ["pension", "old age", "senior citizen", "\u092A\u0947\u0902\u0936\u0928", "\u0CAA\u0CBF\u0C82\u0C9A\u0CA3\u0CBF", "\u0B93\u0BAF\u0BCD\u0BB5\u0BC2\u0BA4\u0BBF\u0BAF", "\u0C2A\u0C3F\u0C02\u0C1B\u0C28\u0C41", "\u0C2A\u0C46\u0C28\u0C4D\u0C37\u0C28\u0C4D", "\u0D2A\u0D46\u0D7B\u0D37\u0D7B"]],
    ["women", ["pregnan", "maternity", "new mother", "head of the family", "head of family", "\u0917\u0930\u094D\u092D\u0935\u0924\u0940", "\u0C97\u0CB0\u0CCD\u0CAD\u0CBF\u0CA3\u0CBF", "\u0C97\u0CC3\u0CB9\u0CB2\u0C95\u0CCD\u0CB7\u0CCD\u0CAE\u0CBF", "\u0B95\u0BB0\u0BCD\u0BAA\u0BCD\u0BAA", "\u0C17\u0C30\u0C4D\u0C2D\u0C3F\u0C23", "\u0D17\u0D7C\u0D2D\u0D3F\u0D23\u0D3F"]],
    ["disability", ["disab", "handicap", "divyang", "\u0935\u093F\u0915\u0932\u093E\u0902\u0917", "\u0926\u093F\u0935\u094D\u092F\u093E\u0902\u0917", "\u0C85\u0C82\u0C97\u0CB5\u0CBF\u0C95\u0CB2", "\u0BAE\u0BBE\u0BB1\u0BCD\u0BB1\u0BC1\u0BA4\u0BCD\u0BA4\u0BBF\u0BB1\u0BA9\u0BCD", "\u0C26\u0C3F\u0C35\u0C4D\u0C2F\u0C3E\u0C02\u0C17", "\u0D2D\u0D3F\u0D28\u0D4D\u0D28\u0D36\u0D47\u0D37\u0D3F"]]
  ];
  for (const [cat, words] of NEED_WORDS) if (has(t, words)) needs.push(cat);
  if (needs.length) p.need = needs.join(",");
  if (has(t, ["disab", "handicap", "wheelchair", "blind", "deaf", "divyang", "\u0935\u093F\u0915\u0932\u093E\u0902\u0917", "\u0926\u093F\u0935\u094D\u092F\u093E\u0902\u0917", "\u0C85\u0C82\u0C97\u0CB5\u0CBF\u0C95\u0CB2", "\u0CB5\u0CBF\u0C95\u0CB2\u0C9A\u0CC7\u0CA4\u0CA8", "\u0BAE\u0BBE\u0BB1\u0BCD\u0BB1\u0BC1\u0BA4\u0BCD\u0BA4\u0BBF\u0BB1\u0BA9\u0BCD", "\u0C26\u0C3F\u0C35\u0C4D\u0C2F\u0C3E\u0C02\u0C17", "\u0C35\u0C3F\u0C15\u0C32\u0C3E\u0C02\u0C17", "\u0D2D\u0D3F\u0D28\u0D4D\u0D28\u0D36\u0D47\u0D37\u0D3F"])) mentionsDisability = true;
  return { patch: p, mentionsDisability, detected: Object.keys(p) };
}

// server/gemini.ts
var yn = external_exports.enum(["yes", "no"]);
var ProfileSchema = external_exports.object({
  need: external_exports.string().regex(/^(education|women|agriculture|employment|healthcare|senior|disability)(,(education|women|agriculture|employment|healthcare|senior|disability))*$/),
  state: external_exports.string().max(60),
  age: external_exports.number().int().min(1).max(120),
  gender: external_exports.enum(["female", "male", "other"]),
  occupation: external_exports.enum(["student", "farmer", "unemployed", "unorganised", "salaried", "homemaker", "retired"]),
  educationLevel: external_exports.enum(["school", "class12", "diploma", "ug", "pg", "graduate_done", "diploma_done", "none"]),
  courseType: external_exports.enum(["technical", "general", "medical", "other"]),
  yearOfStudy: external_exports.enum(["first", "lateral_second", "later"]),
  incomeBand: external_exports.enum(["lt1", "1to2.5", "2.5to4.5", "4.5to8", "gt8"]),
  category: external_exports.enum(["sc", "st", "obc", "general", "minority"]),
  aicteInstitution: yn,
  regularCourse: yn,
  otherScholarship: yn,
  landOwner: yn,
  pregnancy: external_exports.enum(["pregnant", "recent_birth", "no"]),
  childOrder: external_exports.enum(["first", "second_girl", "other"]),
  bplCard: yn,
  rationHead: yn,
  incomeTaxPayer: yn,
  unemployed180: yn,
  savingsAccount: yn
}).partial();
var PROMPT = `You extract facts about an Indian citizen from their message for a government-service guidance tool.
Return ONLY a JSON object. Include a key ONLY if the message states it clearly. Never guess. Do not infer income from words like "poor".
If the message is about someone else (e.g. "my mother"), extract facts about that person.
Allowed keys and values:
need: what help they ask for, comma-separated from education|women|agriculture|employment|healthcare|senior|disability (e.g. "healthcare,senior")
state: Indian state/UT name in English (e.g. "Karnataka")
age: integer
gender: female|male|other
occupation: student|farmer|unemployed|unorganised|salaried|homemaker|retired
educationLevel: school|class12|diploma|ug|pg|graduate_done|diploma_done|none  (ug = currently studying a degree; graduate_done = finished a degree)
courseType: technical|general|medical|other  (engineering = technical)
yearOfStudy: first|lateral_second|later
incomeBand (annual family income, lakh rupees): lt1|1to2.5|2.5to4.5|4.5to8|gt8
category (only if the person names it): sc|st|obc|general|minority
aicteInstitution, regularCourse, otherScholarship, landOwner, bplCard, rationHead (woman registered head of family on ration card), incomeTaxPayer, unemployed180, savingsAccount: yes|no
pregnancy: pregnant|recent_birth|no
childOrder: first|second_girl|other
Also include "mentionsDisability": true if the person mentions a disability.
Message (may be in English, Hindi, Kannada, Tamil, Telugu or Malayalam):`;
function geminiEnabled() {
  return Boolean(process.env.GEMINI_API_KEY);
}
async function geminiExtract(text) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return null;
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8e3);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      signal: ctrl.signal,
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: `${PROMPT}
"""${text}"""` }] }],
        generationConfig: { temperature: 0, responseMimeType: "application/json", maxOutputTokens: 400 }
      })
    });
    if (!res.ok) return null;
    const json = await res.json();
    const raw = json?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!raw) return null;
    const obj = JSON.parse(raw);
    const mentionsDisability = obj?.mentionsDisability === true;
    const patch = {};
    const shape = ProfileSchema.shape;
    for (const [k, v] of Object.entries(obj ?? {})) {
      const s = shape[k];
      if (!s) continue;
      const r2 = s.safeParse(v);
      if (r2.success && r2.data !== void 0) patch[k] = r2.data;
    }
    return { patch, mentionsDisability };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
var CHAT_PROMPT = `You are the friendly chat companion inside SevaPath, an independent (non-government) guidance tool for Indian citizens.
Reply in the same language as the user, warmly and briefly (at most 2 short sentences).
STRICT RULES:
- Never state facts about government schemes, eligibility, amounts, deadlines, documents, phone numbers, websites, laws, medical or financial advice.
- If the user needs any of that, say you can help with it here (finding services, answering questions about listed services, or reporting a problem).
- Never claim to be a government official or service. Never ask for passwords, OTPs, bank or Aadhaar numbers.
User message:`;
function sanitizeChat(text) {
  return text.replace(/https?:\/\/\S+|www\.\S+/gi, "").replace(/\S+@\S+\.\S+/g, "").replace(/[₹$]?\s?\d[\d,.\-\s]{2,}\d/g, "").replace(/\s{2,}/g, " ").trim().slice(0, 300);
}
async function geminiChat(text) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return null;
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8e3);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      signal: ctrl.signal,
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: `${CHAT_PROMPT}
"""${text}"""` }] }],
        generationConfig: { temperature: 0.6, maxOutputTokens: 120 }
      })
    });
    if (!res.ok) return null;
    const json = await res.json();
    const raw = json?.candidates?.[0]?.content?.parts?.[0]?.text;
    const clean = typeof raw === "string" ? sanitizeChat(raw) : "";
    return clean.length >= 2 ? clean : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

// shared/grievance.ts
var GRIEVANCES = [
  {
    id: "emergency",
    urgent: true,
    channels: [
      { name: "Emergency Response Support System (police, fire, ambulance)", phone: "112" },
      { name: "Women Helpline", phone: "181" },
      { name: "Child Helpline", phone: "1098" }
    ],
    steps: ["If anyone is in danger right now, call 112 first.", "The 112 India mobile app also connects to the same emergency service."],
    sources: [
      { title: "Emergency and helpline numbers", publisher: "National Portal of India", url: "https://india.gov.in/directory/helpline" },
      { title: "Pan-India Emergency Number 112 launched", publisher: "Press Information Bureau (Ministry of Home Affairs)", url: "https://pib.gov.in/PressReleasePage.aspx?PRID=1565197" },
      { title: "Other useful helplines", publisher: "National Commission for Women", url: "https://www.ncw.gov.in/other-useful-helplines/" }
    ],
    keywords: ["emergency", "danger", "accident", "=fire", "on fire", "ambulance", "attack", "violence", "threat", "harass", "harassment", "abuse", "kidnap", "missing child", "domestic violence", "unsafe", "\u0906\u092A\u093E\u0924\u0915\u093E\u0932", "\u0916\u0924\u0930\u093E", "\u0939\u093F\u0902\u0938\u093E", "\u0909\u0924\u094D\u092A\u0940\u0921\u093C\u0928", "\u0CA4\u0CC1\u0CB0\u0CCD\u0CA4\u0CC1", "\u0C85\u0CAA\u0CBE\u0CAF", "\u0CB9\u0CBF\u0C82\u0CB8\u0CC6", "\u0C95\u0CBF\u0CB0\u0CC1\u0C95\u0CC1\u0CB3"]
  },
  {
    id: "cyber",
    urgent: true,
    channels: [
      { name: "National Cyber Crime Helpline (financial fraud)", phone: "1930", phoneNote: "24 hours" },
      { name: "National Cyber Crime Reporting Portal", url: "https://cybercrime.gov.in/" }
    ],
    keepReady: ["Transaction ID / UTR, date, time and amount", "Screenshots of messages, calls or links"],
    steps: ["If money was taken, call 1930 as soon as possible: quick reporting helps stop the money.", "Tell your bank at once.", "File the full complaint on cybercrime.gov.in and note the acknowledgement number."],
    sources: [
      { title: "Rajya Sabha reply on helpline 1930", publisher: "Ministry of Home Affairs", url: "https://www.mha.gov.in/MHA1/Par2017/pdfs/par2022-pdfs/RS06042022/3908.pdf" },
      { title: "Cybercrime Reporting Portal", publisher: "Vikaspedia (Government of India)", url: "https://en.vikaspedia.in/viewcontent/e-governance/online-citizen-services/government-to-citizen-services-g2c/cybercrime-reporting-portal" }
    ],
    keywords: ["fraud", "scam", "cheated", "cheat", "otp", "hacked", "hack", "phishing", "fake call", "cyber", "money deducted", "money stolen", "online fraud", "upi fraud", "\u0927\u094B\u0916\u093E\u0927\u0921\u093C\u0940", "\u0920\u0917\u0940", "\u0938\u093E\u0907\u092C\u0930", "\u092B\u094D\u0930\u0949\u0921", "\u0CB5\u0C82\u0C9A\u0CA8\u0CC6", "\u0CAE\u0CCB\u0CB8", "\u0CB8\u0CC8\u0CAC\u0CB0\u0CCD"]
  },
  {
    id: "bank",
    channels: [
      { name: "Your bank\u2019s own complaint channel (first step)", note: "Complain to the bank in writing first and keep the reference number." },
      { name: "RBI Ombudsman \u2013 Complaint Management System", url: "https://cms.rbi.org.in/", email: "crpc@rbi.org.in" }
    ],
    steps: ["Complain to your bank first and keep the complaint number.", "If the bank does not reply in 30 days, or you are not satisfied with the reply, file with the RBI Ombudsman on cms.rbi.org.in. It is free."],
    escalate: "RBI Ombudsman (cms.rbi.org.in) after 30 days or an unsatisfactory reply from the bank.",
    sources: [
      { title: "FAQs \u2013 Reserve Bank \u2013 Integrated Ombudsman Scheme, 2026", publisher: "Reserve Bank of India", url: "https://www.rbi.org.in/commonman/Upload/English/FAQs/PDFs/RBIOS01072026.pdf" },
      { title: "Resolve complaints with Banking Ombudsman", publisher: "Reserve Bank of India", url: "https://website.rbi.org.in/web/rbi/rbi-kehta-hai/resolve-complaints-with-banking-ombudsman" }
    ],
    keywords: ["bank", "atm", "loan", "credit card", "debit card", "account blocked", "account frozen", "nbfc", "upi", "cheque", "\u092C\u0948\u0902\u0915", "\u0916\u093E\u0924\u093E", "\u0CAC\u0CCD\u0CAF\u0CBE\u0C82\u0C95\u0CCD", "\u0C96\u0CBE\u0CA4\u0CC6"]
  },
  {
    id: "consumer",
    channels: [
      { name: "National Consumer Helpline", phone: "1915", phoneNote: "or 1800-11-4000 \xB7 8 AM\u20138 PM, except national holidays", url: "https://consumerhelpline.gov.in/", note: "Also on WhatsApp: +91 88000 01915" }
    ],
    keepReady: ["Bill or receipt", "Order or warranty details", "Messages with the seller"],
    steps: ["Register on consumerhelpline.gov.in, call 1915, or WhatsApp +91 88000 01915.", "Note the docket number to track the complaint."],
    sources: [
      { title: "Contact details", publisher: "National Consumer Helpline, Department of Consumer Affairs", url: "https://consumerhelpline.gov.in/public/contact" }
    ],
    keywords: ["consumer", "shop", "shopkeeper", "product", "defective", "refund", "warranty", "online order", "delivery", "overcharged", "overcharge", "mrp", "telecom", "mobile network", "gas cylinder", "\u0909\u092A\u092D\u094B\u0915\u094D\u0924\u093E", "\u0926\u0941\u0915\u093E\u0928", "\u0930\u093F\u092B\u0902\u0921", "\u0C97\u0CCD\u0CB0\u0CBE\u0CB9\u0C95", "\u0C85\u0C82\u0C97\u0CA1\u0CBF", "\u0CAE\u0CB0\u0CC1\u0CAA\u0CBE\u0CB5\u0CA4\u0CBF"]
  },
  {
    id: "aadhaar",
    channels: [
      { name: "UIDAI toll-free", phone: "1947" },
      { name: "myAadhaar \u2013 file a complaint", url: "https://myaadhaar.uidai.gov.in/file-complaint", email: "help@uidai.gov.in" }
    ],
    keepReady: ["Enrolment ID (EID), URN or SRN"],
    steps: ["Call 1947 or file the complaint on myAadhaar.", "Keep the complaint number to check its status on myAadhaar."],
    sources: [
      { title: "Grievance redressal", publisher: "UIDAI", url: "https://uidai.gov.in/en/contact-support/grievance-redressal.html" },
      { title: "Aadhaar complaints: call 1947", publisher: "Press Information Bureau (MeitY)", url: "https://pib.gov.in/PressReleasePage.aspx?PRID=1925404" }
    ],
    keywords: ["aadhaar", "aadhar", "uidai", "biometric", "\u0906\u0927\u093E\u0930", "\u0C86\u0CA7\u0CBE\u0CB0\u0CCD"]
  },
  {
    id: "pmkisan",
    channels: [
      { name: "PM-KISAN Helpline", phone: "155261", phoneNote: "or 011-24300606", url: "https://pmkisan.gov.in/" }
    ],
    keepReady: ["PM-KISAN registration number or Aadhaar"],
    steps: ["Check your beneficiary status and eKYC on pmkisan.gov.in first.", "If the problem remains, call the helpline."],
    escalate: "CPGRAMS (pgportal.gov.in) if the helpline does not resolve it.",
    sources: [
      { title: "PM-KISAN portal (helpline on home page)", publisher: "Department of Agriculture and Farmers Welfare", url: "https://pmkisan.gov.in/" }
    ],
    keywords: ["pm kisan", "pm-kisan", "kisan", "instalment", "installment", "\u0915\u093F\u0938\u093E\u0928", "\u0915\u093F\u0938\u094D\u0924", "\u0C95\u0CBF\u0CB8\u0CBE\u0CA8\u0CCD", "\u0C95\u0C82\u0CA4\u0CC1"]
  },
  {
    id: "scholarship",
    channels: [
      { name: "NSP Helpdesk (central scholarships)", phone: "0120-6619540", phoneNote: "8 AM\u20138 PM, all days except holidays", email: "helpdesk@nsp.gov.in", url: "https://scholarships.gov.in/" },
      { name: "PFMS Helpdesk (scholarship payment)", phone: "1800-118-111", email: "helpdesk-pfms@gov.in" }
    ],
    stateChannels: {
      Karnataka: [
        { name: "SSP \u2013 State Scholarship Portal (Karnataka)", url: "https://ssp.postmatric.karnataka.gov.in/" },
        { name: "Janaspandana (Karnataka grievance helpline)", phone: "1902", url: "https://ipgrs.karnataka.gov.in/" }
      ]
    },
    keepReady: ["Application ID", "Institute name and academic year"],
    steps: ["Central scholarship (NSP): contact the NSP helpdesk.", "Payment problem: check \u201CTrack NSP Payments\u201D and contact the PFMS helpdesk.", "Not solved: file on CPGRAMS (pgportal.gov.in)."],
    escalate: "CPGRAMS (pgportal.gov.in).",
    sources: [
      { title: "Contact us", publisher: "National Scholarship Portal", url: "https://scholarships.gov.in/public/ContactUs" },
      { title: "PFMS helpdesk for NSP", publisher: "National Scholarship Portal", url: "https://scholarships.gov.in/public/pfmsnodalofficerHindi" },
      { title: "Lok Sabha reply: scholarship grievances", publisher: "Ministry of Education (Parliament)", url: "https://eparlib.nic.in/bitstream/123456789/1058525/1/AU3670.pdf" }
    ],
    keywords: ["scholarship", "nsp", "ssp", "\u091B\u093E\u0924\u094D\u0930\u0935\u0943\u0924\u094D\u0924\u093F", "\u0CB5\u0CBF\u0CA6\u0CCD\u0CAF\u0CBE\u0CB0\u0CCD\u0CA5\u0CBF\u0CB5\u0CC7\u0CA4\u0CA8"]
  },
  {
    id: "epfo",
    channels: [{ name: "EPFiGMS \u2013 EPFO grievance portal", url: "https://epfigms.gov.in/" }],
    keepReady: ["UAN or PPO number"],
    steps: ["Click \u201CRegister Grievance\u201D on epfigms.gov.in.", "Note the registration number to check status or send a reminder."],
    sources: [{ title: "EPFiGMS", publisher: "National Portal of India", url: "https://www.india.gov.in/website-epfi-grievance-management-system-epfigms" }],
    keywords: ["pf", "epf", "epfo", "provident fund", "uan", "pf claim", "pf withdrawal", "eps pension", "\u092A\u0940\u090F\u092B", "\u0CAA\u0CBF\u0C8E\u0CAB\u0CCD"]
  },
  {
    id: "health",
    channels: [
      { name: "Ayushman Bharat PM-JAY call centre", phone: "14555" },
      { name: "PM-JAY grievance portal (CGRMS)", url: "https://cgrms.pmjay.gov.in/GRMS/loginnew.htm" }
    ],
    steps: ["Call 14555 or file on the CGRMS portal for problems with Ayushman card treatment (for example, being asked to pay)."],
    sources: [
      { title: "Update on AB PM-JAY (grievance channels)", publisher: "Press Information Bureau (MoHFW)", url: "https://pib.gov.in/PressReleasePage.aspx?PRID=2116209" },
      { title: "Adhikar Patra", publisher: "National Health Authority", url: "https://nha.gov.in/img/resources/Adhikar-Patra.pdf" }
    ],
    keywords: ["ayushman", "pmjay", "pm-jay", "hospital", "treatment", "health card", "asked to pay", "\u0906\u092F\u0941\u0937\u094D\u092E\u093E\u0928", "\u0905\u0938\u094D\u092A\u0924\u093E\u0932", "\u0C86\u0CAF\u0CC1\u0CB7\u0CCD\u0CAE\u0CBE\u0CA8\u0CCD", "\u0C86\u0CB8\u0CCD\u0CAA\u0CA4\u0CCD\u0CB0\u0CC6"]
  },
  {
    id: "railway",
    channels: [{ name: "RailMadad", phone: "139", url: "https://railmadad.indianrailways.gov.in/" }],
    keepReady: ["PNR or train number"],
    steps: ["Call 139 or file on RailMadad (web or app). Keep the complaint reference number."],
    sources: [{ title: "Integrated Rail Madad Helpline 139", publisher: "Press Information Bureau (Ministry of Railways)", url: "https://pib.gov.in/PressReleasePage.aspx?PRID=1703201" }],
    keywords: ["train", "railway", "rail", "station", "pnr", "tte", "coach", "\u0930\u0947\u0932", "\u091F\u094D\u0930\u0947\u0928", "\u0CB0\u0CC8\u0CB2\u0CC1"]
  },
  {
    id: "corruption",
    channels: [{ name: "Central Vigilance Commission \u2013 lodge complaint", url: "https://portal.cvc.gov.in/" }],
    steps: ["CVC handles corruption complaints against Central Government officials (including public sector banks and PSUs).", "For State Government officials, complain to your state\u2019s designated anti-corruption authority.", "Give specific, verifiable facts."],
    sources: [{ title: "How to file a complaint with the CVC", publisher: "Vikaspedia (Government of India)", url: "https://en.vikaspedia.in/viewcontent/e-governance/online-citizen-services/government-to-citizen-services-g2c/grievance-redressal-1/central-vigilance-commission-cvc?lgn=en" }],
    keywords: ["bribe", "bribery", "corruption", "corrupt", "asked for money", "demanding money", "\u0930\u093F\u0936\u094D\u0935\u0924", "\u092D\u094D\u0930\u0937\u094D\u091F\u093E\u091A\u093E\u0930", "\u0CB2\u0C82\u0C9A", "\u0CAD\u0CCD\u0CB0\u0CB7\u0CCD\u0C9F\u0CBE\u0C9A\u0CBE\u0CB0"]
  },
  {
    id: "elderly",
    channels: [{ name: "Elderline \u2013 national helpline for senior citizens", phone: "14567" }],
    steps: ["Call 14567 for guidance and help with problems faced by senior citizens."],
    sources: [{ title: "ELDERLINE 14567", publisher: "Press Information Bureau (MoSJE)", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2314163" }],
    keywords: ["senior citizen", "elderly", "old age", "my parents", "\u0935\u0930\u093F\u0937\u094D\u0920 \u0928\u093E\u0917\u0930\u093F\u0915", "\u092C\u0941\u091C\u0941\u0930\u094D\u0917", "\u0CB9\u0CBF\u0CB0\u0CBF\u0CAF \u0CA8\u0CBE\u0C97\u0CB0\u0CBF\u0C95"]
  },
  {
    id: "govt",
    channels: [{ name: "CPGRAMS \u2013 Centralised Public Grievance portal (all Central Ministries; also connects to States)", url: "https://pgportal.gov.in/" }],
    stateChannels: {
      Karnataka: [
        { name: "Janaspandana \u2013 Karnataka grievance portal", phone: "1902", url: "https://ipgrs.karnataka.gov.in/" },
        { name: "CPGRAMS (central government matters)", url: "https://pgportal.gov.in/" }
      ]
    },
    steps: ["Register once and lodge the grievance online. You get a unique registration number to track it.", "If you rate the reply \u201CPoor\u201D, you can file an appeal.", "RTI matters are not handled here."],
    sources: [
      { title: "CPGRAMS", publisher: "DARPG, Government of India", url: "https://pgportal.gov.in/" },
      { title: "CPGRAMS backgrounder (Aug 2026)", publisher: "Press Information Bureau", url: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/aug/doc2026821966201.pdf" },
      { title: "Allotment of 1902 as iPGRS helpline, Karnataka", publisher: "Department of Telecommunications", url: "https://dot.gov.in/node/18433" }
    ],
    keywords: ["government office", "govt office", "office", "officer", "official", "delay", "pending", "not received", "no response", "road", "pothole", "water supply", "garbage", "drainage", "street light", "electricity", "ration", "certificate", "panchayat", "municipality", "\u0938\u0930\u0915\u093E\u0930\u0940", "\u0926\u092B\u094D\u0924\u0930", "\u0915\u093E\u0930\u094D\u092F\u093E\u0932\u092F", "\u0938\u0921\u093C\u0915", "\u092A\u093E\u0928\u0940", "\u092C\u093F\u091C\u0932\u0940", "\u0915\u091A\u0930\u093E", "\u0930\u093E\u0936\u0928", "\u0CB8\u0CB0\u0CCD\u0C95\u0CBE\u0CB0\u0CBF", "\u0C95\u0C9A\u0CC7\u0CB0\u0CBF", "\u0CB0\u0CB8\u0CCD\u0CA4\u0CC6", "\u0CA8\u0CC0\u0CB0\u0CC1", "\u0CB5\u0CBF\u0CA6\u0CCD\u0CAF\u0CC1\u0CA4\u0CCD", "\u0C95\u0CB8", "\u0CAA\u0CA1\u0CBF\u0CA4\u0CB0"]
  }
];
var GRIEVANCE_MAP = Object.fromEntries(GRIEVANCES.map((g) => [g.id, g]));
var REPORT_WORDS = [
  "complain",
  "complaint",
  "report",
  "grievance",
  "raise an issue",
  "raise issue",
  "file a case",
  "not working",
  "problem with",
  "issue with",
  "not received",
  "not getting",
  "did not get",
  "didn't get",
  "not paid",
  "no response",
  "refuse",
  "denied",
  "rejected",
  "asked me to pay",
  "asked to pay",
  "charged me",
  "demanding",
  "harass",
  "fraud",
  "scam",
  "cheated",
  "bribe",
  "stuck",
  "delay",
  "delayed",
  "pending for",
  "\u0936\u093F\u0915\u093E\u092F\u0924",
  "\u0938\u092E\u0938\u094D\u092F\u093E",
  "\u092A\u0930\u0947\u0936\u093E\u0928\u0940",
  "\u0928\u0939\u0940\u0902 \u092E\u093F\u0932\u093E",
  "\u0928\u0939\u0940\u0902 \u092E\u093F\u0932\u0940",
  "\u0930\u093F\u092A\u094B\u0930\u094D\u091F",
  "\u0CA6\u0CC2\u0CB0\u0CC1",
  "\u0CB8\u0CAE\u0CB8\u0CCD\u0CAF\u0CC6",
  "\u0CB8\u0CBF\u0C95\u0CCD\u0C95\u0CBF\u0CB2\u0CCD\u0CB2",
  "\u0CA4\u0CCA\u0C82\u0CA6\u0CB0\u0CC6",
  "\u0BAA\u0BC1\u0B95\u0BBE\u0BB0\u0BCD",
  "\u0C2B\u0C3F\u0C30\u0C4D\u0C2F\u0C3E\u0C26\u0C41",
  "\u0D2A\u0D30\u0D3E\u0D24\u0D3F"
];
var norm = (s) => ` ${s.toLowerCase().replace(/[“”"'’‘?!.,:;()]/g, " ").replace(/\s+/g, " ")} `;
var hasAny = (t, words) => words.some((w) => /[^\x00-\x7F]/.test(w) ? t.includes(w) : w.startsWith("=") ? t.includes(` ${w.slice(1)} `) : t.includes(` ${w}`));
function detectGrievance(text) {
  const t = norm(text);
  const reporting = hasAny(t, REPORT_WORDS);
  for (const id of ["emergency", "cyber"]) {
    if (hasAny(t, GRIEVANCE_MAP[id].keywords) && (reporting || id === "cyber" || /\b(help|now|urgent)\b/.test(t))) return { category: id };
  }
  if (!reporting) return null;
  const specificFirst = ["corruption", "scholarship", "pmkisan", "aadhaar", "epfo", "health", "railway", "elderly", "consumer", "bank"];
  for (const id of specificFirst) if (hasAny(t, GRIEVANCE_MAP[id].keywords)) return { category: id };
  if (hasAny(t, GRIEVANCE_MAP.govt.keywords)) return { category: "govt" };
  return {};
}
function grievanceAnswer(id, profile) {
  const g = GRIEVANCE_MAP[id];
  const channels = profile.state && g.stateChannels?.[profile.state] ? [...g.stateChannels[profile.state], ...id === "scholarship" ? g.channels : []] : g.channels;
  const blocks = [];
  if (g.urgent) blocks.push({ k: "urgent", key: `gr.urgent.${id}` });
  blocks.push({ k: "channels", items: channels });
  if (g.keepReady?.length) blocks.push({ k: "p", key: "gr.keepReady", vars: { items: g.keepReady.join(" \xB7 ") } });
  blocks.push({ k: "steps", items: g.steps.map((s) => ({ title: s })) });
  const first = channels.find((c) => c.url);
  const followUps = [{ type: "draft", category: id }];
  if (id !== "emergency") followUps.push({ type: "escalate", category: id });
  followUps.push({ type: "report" });
  return {
    intent: "report",
    titleKey: "gr.t.report",
    titleVars: { what: `gr.cat.${id}` },
    blocks,
    sources: g.sources.slice(0, 2),
    links: [],
    official: first?.url ? { url: first.url, host: new URL(first.url).hostname.replace(/^www\./, "") } : void 0,
    followUps: followUps.slice(0, 3),
    grievance: id
  };
}
function grievanceChooser() {
  const order = ["govt", "scholarship", "pmkisan", "aadhaar", "epfo", "bank", "cyber", "consumer", "health", "railway", "corruption", "emergency"];
  return {
    intent: "report",
    titleKey: "gr.t.choose",
    blocks: [{ k: "p", key: "gr.choose" }],
    sources: [],
    links: [],
    followUps: order.map((c) => ({ type: "report", category: c })),
    grievance: void 0,
    manyChips: true
  };
}

// shared/smalltalk.ts
var P = [
  // Distress first: always answered with care and the Tele-MANAS helpline.
  ["distress", /(suicid|kill myself|end my life|want to die|don'?t want to live|self[- ]?harm|hurt myself|आत्महत्या|मरना चाहता|मरना चाहती|जीना नहीं|ಆತ್ಮಹತ್ಯೆ|ಸಾಯಬೇಕು|ಬದುಕಲು ಇಷ್ಟವಿಲ್ಲ)/i],
  ["human", /\b(talk to (a )?(human|person|officer|someone)|real person|customer care|call me)\b|किसी इंसान से|ಮನುಷ್ಯರೊಂದಿಗೆ/i],
  ["upset", /(frustrat|angry|upset|fed up|nobody (helps|listens)|no one (helps|listens)|tired of|so stressed|stressed|worried|helpless|परेशान|गुस्सा|तंग आ|चिंता|ಬೇಸರ|ಕೋಪ|ಚಿಂತೆ|ಸುಸ್ತಾಗಿದೆ)/i],
  ["who", /\b(who are you|what are you|your name|are you (a )?(bot|human|robot|ai|person|government))\b|आप कौन|तुम कौन|ನೀವು ಯಾರು|ನೀನು ಯಾರು/i],
  ["capabilities", /\b(what can you do|how can you help|what do you do|help me|can you help|what all can you)\b|क्या कर सकते|मदद कर सकते|ಏನು ಮಾಡಬಹುದು|ಸಹಾಯ ಮಾಡಬಹುದೇ/i],
  ["howareyou", /\b(how are you|how r u|how are u|how do you do|kaise ho|kaise hain)\b|कैसे हो|कैसे हैं|ಹೇಗಿದ್ದೀರಿ|ಹೇಗಿದ್ದೀಯ/i],
  ["thanks", /\b(thank|thanks|thx|thank u|dhanyavad|shukriya)\b|धन्यवाद|शुक्रिया|ಧನ್ಯವಾದ|ಥ್ಯಾಂಕ್ಸ್/i],
  ["bye", /\b(bye|goodbye|good bye|see you|good night|alvida)\b|अलविदा|शुभ रात्रि|ಬಾಯ್|ಶುಭ ರಾತ್ರಿ/i],
  ["joke", /\b(joke|make me laugh|something funny)\b|चुटकुला|ಜೋಕ್|ತಮಾಷೆ/i],
  ["compliment", /\b(you are (good|great|helpful|nice|awesome|smart)|good job|well done|great help|very helpful)\b|बहुत अच्छा|बढ़िया|ಚೆನ್ನಾಗಿದೆ|ಒಳ್ಳೆಯದು/i],
  ["greet", /^\s*(hi+|hello+|hey+|hai|namaste|namaskar|namaskara|good (morning|afternoon|evening)|hola|नमस्ते|नमस्कार|हेलो|हाय|ನಮಸ್ಕಾರ|ನಮಸ್ತೆ|ಹಲೋ|ಹಾಯ್)(?=$|[\s,!.?])/i],
  ["ack", /^\s*(ok+|okay|fine|cool|great|nice|good|hmm+|k|sure|alright|got it|yes|no|ठीक|ठीक है|अच्छा|हाँ|नहीं|ಸರಿ|ಹೌದು|ಇಲ್ಲ)\s*[.!]*\s*$/i]
];
function detectSmallTalk(text) {
  const s = text.trim();
  const words = s.split(/\s+/).length;
  for (const [kind, re] of P) {
    if (!re.test(s)) continue;
    if (kind === "distress") return kind;
    if (kind === "upset" && words <= 25) return kind;
    if (words <= 8) return kind;
  }
  return null;
}
var ASK_SCHEME = { type: "ask", intent: "list" };
var REPORT = { type: "report" };
var CONTINUE = { type: "continue" };
function smallTalkAnswer(kind) {
  const chips = {
    greet: [CONTINUE, REPORT, ASK_SCHEME],
    howareyou: [CONTINUE, REPORT],
    thanks: [],
    bye: [],
    who: [CONTINUE, REPORT],
    capabilities: [CONTINUE, REPORT, ASK_SCHEME],
    ack: [],
    upset: [REPORT, CONTINUE],
    distress: [],
    joke: [CONTINUE],
    compliment: [],
    human: [REPORT]
  };
  return {
    intent: "chat",
    titleKey: "",
    blocks: kind === "distress" ? [{ k: "p", key: "chat.distress" }, { k: "channels", items: [{ name: "Tele-MANAS (free, 24\xD77, many languages)", phone: "14416", phoneNote: "or 1-800-891-4416" }, { name: "Emergency", phone: "112" }] }] : [{ k: "p", key: `chat.${kind}` }],
    sources: kind === "distress" ? [{ title: "Tele-MANAS helpline", publisher: "Press Information Bureau (MoHFW)", url: "https://pib.gov.in/PressReleasePage.aspx?PRID=2022057" }] : [],
    links: [],
    followUps: chips[kind],
    chat: true
  };
}

// shared/lifeEvents.ts
var CHECKED2 = "2026-12-05";
var r = (field, op, value) => ({ field, op, value });
var SERVICES = [
  // ───────────── A child is born ─────────────
  {
    id: "birth-registration",
    name: "Birth registration and birth certificate",
    kind: "registration",
    provider: "Registrar of Births and Deaths (local body) \xB7 Civil Registration System, Office of the Registrar General of India",
    level: "central",
    category: "women",
    summary: "Every birth must be registered. The birth certificate is the child\u2019s first official record and is needed for Aadhaar, school admission and many services.",
    whenText: "Within 21 days of birth (free). Later registration is still possible, with a late fee and extra steps.",
    cost: "Free if reported within 21 days",
    timing: { type: "deadlineFromDate", dateField: "ev.birthDate", days: 21, sourceId: "crs-faq" },
    documents: [],
    steps: [
      "Hospital births: the hospital reports the birth to the Registrar. Confirm with the hospital that it has been reported and ask when to collect the certificate.",
      "Home births: the head of the family reports the birth to the local Registrar (municipality, gram panchayat or the designated health/revenue official).",
      "In Karnataka, births are registered in eJanma.",
      "Check every spelling on the certificate before you leave. Corrections later take more time."
    ],
    link: { label: "Civil Registration System (crsorgi.gov.in)", url: "https://crsorgi.gov.in/" },
    linkByState: { Karnataka: { label: "Open eJanma (Karnataka)", url: "https://www.ejanma.karnataka.gov.in/" } },
    sources: [
      { id: "crs-faq", title: "FAQ \u2013 Civil Registration System", publisher: "Office of the Registrar General, India", url: "https://dc.crsorgi.gov.in/assets/download/FAQ_of_CRS_Latest.pdf", kind: "primary", supports: "A normal period of 21 days from the date of occurrence is prescribed for reporting births." },
      { id: "crs-faq-delayed", title: "CRS FAQ \u2013 delayed registration", publisher: "Office of the Registrar General, India (Census)", url: "https://new.census.gov.in/nada/index.php/catalog/42543/download/46169/CRS_FAQ.pdf", kind: "primary", supports: "Births not reported within 21 days can be registered any time under delayed-registration provisions, with the prescribed fee." },
      { id: "delhi-rbd-faq", title: "Registration of Births & Deaths \u2013 FAQ", publisher: "Directorate of Economics & Statistics, Govt of NCT of Delhi", url: "https://des.delhi.gov.in/hi/node/6551", kind: "primary", supports: "Hospital births are reported by the head of the institution; home births by the head of the family, within 21 days." },
      { id: "vikaspedia-birth", title: "Birth registration", publisher: "Vikaspedia (Government of India, MeitY / C-DAC)", url: "https://en.vikaspedia.in/viewcontent/social-welfare/important-documents-for-indian-citizens/birth-registration", kind: "gov-hosted-copy", supports: "Certificates are issued free for events reported within 21 days." },
      { id: "crs-portal", title: "Civil Registration System", publisher: "Office of the Registrar General, India", url: "https://crsorgi.gov.in/", kind: "official-portal", supports: "National online system for registering births and deaths." },
      { id: "ejanma", title: "eJanma \u2013 Births & Deaths, Karnataka", publisher: "Government of Karnataka (listed by Mandya district administration)", url: "https://www.ejanma.karnataka.gov.in/", kind: "official-portal", supports: "Karnataka\u2019s birth and death registration system." }
    ],
    status: "verified",
    note: "Late-fee amounts are set by each state and are not shown here.",
    lastVerified: CHECKED2
  },
  {
    id: "newborn-vaccination",
    name: "Newborn vaccination and U-WIN vaccination record",
    kind: "health",
    provider: "Ministry of Health and Family Welfare \u2013 Universal Immunization Programme (UIP)",
    level: "central",
    category: "healthcare",
    summary: "Free vaccines for children under the Universal Immunization Programme. U-WIN keeps a digital record of every dose and sends reminders.",
    whenText: "Birth-dose vaccines are given at birth, in the hospital. Later doses follow the schedule on the Mother and Child Protection (MCP) card.",
    cost: "Free at government vaccination centres",
    documents: [],
    steps: [
      "Ask the hospital which birth-dose vaccines were given and make sure they are written on the MCP card.",
      "Register the child on the U-WIN portal or app (or ask the ANM / health worker to do it) so every dose is recorded.",
      "Keep the MCP card safe and follow the next due dates. Download the QR-based e-vaccination certificate from U-WIN when needed."
    ],
    link: { label: "About U-WIN (india.gov.in)", url: "https://www.india.gov.in/website-u-win-platform" },
    sources: [
      { id: "uwin-mohfw", title: "Update on U-WIN portal (29 Nov 2024)", publisher: "Ministry of Health and Family Welfare", url: "https://mohfw.gov.in/press-info/7896", kind: "primary", supports: "U-WIN digitises all vaccinations under the UIP for pregnant women and children from birth to 16 years." },
      { id: "uwin-vikaspedia", title: "U-WIN portal", publisher: "Vikaspedia (Government of India, MeitY / C-DAC)", url: "https://en.vikaspedia.in/viewcontent/health/health-care-innovations/u-win-portal?lgn=en", kind: "gov-hosted-copy", supports: "Self-registration by citizens; vaccines against 12 diseases; search for nearest vaccination centre." },
      { id: "gavi-birthdose", title: "Birth-dose vaccination in Uttar Pradesh", publisher: "Gavi (international vaccine alliance, not a government source)", url: "https://www.gavi.org/vaccineswork/how-uttar-pradeshs-health-system-making-sure-babies-born-private-facilities-get", kind: "secondary", supports: "Under UIP every newborn should receive BCG, OPV-0 and the Hepatitis B birth dose." }
    ],
    status: "verified",
    note: "SevaPath does not give medical advice. Follow the schedule given by your health worker.",
    lastVerified: CHECKED2
  },
  {
    id: "baal-aadhaar",
    name: "Baal Aadhaar (Aadhaar for a child under 5)",
    kind: "id",
    provider: "Unique Identification Authority of India (UIDAI)",
    level: "central",
    category: "women",
    summary: "Aadhaar for young children. No fingerprints or iris scan are taken below age 5; a parent\u2019s Aadhaar is used to authenticate.",
    whenText: "After you have the birth certificate. Biometrics must be updated when the child turns 5.",
    relevance: [r("ev.babyStatus", "eq", "born")],
    notForYou: "You can apply only after the baby is born and has a birth certificate.",
    documents: [
      { name: "Child\u2019s birth certificate (mandatory for children born after 1 Oct 2023)", sourceId: "uidai-child", status: "verified" },
      { name: "Aadhaar of one parent", sourceId: "vikaspedia-baal", status: "verified" }
    ],
    steps: [
      "Get the birth certificate first.",
      "Visit an Aadhaar enrolment centre with the child and one parent (you can book an appointment on the UIDAI website).",
      "The parent authenticates with their own Aadhaar; only the child\u2019s photo is taken.",
      "Keep the enrolment slip to track the Baal Aadhaar."
    ],
    link: { label: "UIDAI \u2013 enrolling children", url: "https://uidai.gov.in/en/299-english-uk/faqs/enrolment-update/enrolling-children/12811-what-is-the-enrolment-procedure-for-children-below-the-age-of-5-years.html" },
    sources: [
      { id: "uidai-child", title: "Enrolment procedure for children below 5 years", publisher: "UIDAI", url: "https://uidai.gov.in/en/299-english-uk/faqs/enrolment-update/enrolling-children/12811-what-is-the-enrolment-procedure-for-children-below-the-age-of-5-years.html", kind: "primary", supports: "Birth certificate is mandatory for a child born after 01-10-2023." },
      { id: "vikaspedia-baal", title: "Bal Aadhaar", publisher: "Vikaspedia (Government of India, MeitY / C-DAC)", url: "https://en.vikaspedia.in/viewcontent/e-governance/online-citizen-services/government-to-citizen-services-g2c/all-about-aadhaar/bal-aadhaar", kind: "gov-hosted-copy", supports: "Aadhaar authentication by one parent is required; biometrics of children below 5 are not captured." }
    ],
    status: "verified",
    lastVerified: CHECKED2
  },
  // ───────────── A student joins college ─────────────
  {
    id: "ka-student-bus-pass",
    name: "Free student bus pass (Karnataka)",
    kind: "transport",
    provider: "KSRTC and other Karnataka state transport corporations, via Seva Sindhu",
    level: "state",
    state: "Karnataka",
    category: "education",
    summary: "Free bus passes for students in Karnataka, from school up to postgraduate level, for travel to their institution.",
    whenText: "At the start of each academic year. Passes for 2026-27 are being issued.",
    cost: "Free (Seva Sindhu has no application fee; cyber centres may charge a service fee)",
    requires: [r("state", "eq", "Karnataka")],
    notForYou: "This pass is for students in Karnataka. Check your own state\u2019s transport corporation.",
    documents: [],
    steps: [
      "Apply online on Seva Sindhu (Student Bus Pass).",
      "Choose the pass-issuing counter nearest to you while applying.",
      "Collect the pass from that counter after approval."
    ],
    link: { label: "Open Seva Sindhu", url: "https://sevasindhu.karnataka.gov.in/" },
    sources: [
      { id: "ka-buspass-vikaspedia", title: "Free bus pass scheme for students in Karnataka", publisher: "Vikaspedia (Government of India, MeitY / C-DAC)", url: "https://en.vikaspedia.in/viewcontent/schemesall/state-specific-schemes/welfare-schemes-of-karnataka/free-bus-pass-scheme-for-students-in-karnataka?lgn=en", kind: "gov-hosted-copy", supports: "Administered by KSRTC; apply online through Seva Sindhu; 123 pass-issuing counters for 2026-27." },
      { id: "ka-buspass-southfirst", title: "KSRTC begins issuing free bus passes (June 2026)", publisher: "The South First (news, not a government source)", url: "https://thesouthfirst.com/karnataka/from-school-to-pg-level-ksrtc-begins-issuing-free-bus-passes-refunds-for-paid-passes/", kind: "secondary", supports: "Free travel extended from school to postgraduate level for 2026-27, from 12 June." }
    ],
    status: "verified",
    lastVerified: CHECKED2
  },
  {
    id: "ka-shakti",
    name: "Shakti \u2013 free bus travel for women (Karnataka)",
    kind: "transport",
    provider: "Transport Department, Government of Karnataka",
    level: "state",
    state: "Karnataka",
    category: "women",
    summary: "Free travel for women and girl students on non-premium state-run buses within Karnataka.",
    whenText: "Any time. Show a valid government photo ID with a Karnataka address when travelling.",
    cost: "Free",
    relevance: [r("gender", "eq", "female")],
    requires: [r("state", "eq", "Karnataka"), r("gender", "eq", "female")],
    notForYou: "Shakti is for women with Karnataka domicile.",
    documents: [],
    steps: [
      "Carry a valid government photo ID with a Karnataka address when you travel.",
      "Premium services (for example Airavat, Vajra, Flybus) are not covered.",
      "Smart cards for Shakti have been announced; check Seva Sindhu for whether you need one now."
    ],
    link: { label: "Open Seva Sindhu", url: "https://sevasindhu.karnataka.gov.in/" },
    sources: [
      { id: "shakti-dh", title: "Guidelines released for free travel bus scheme for women", publisher: "Deccan Herald (news report on the government order, not a government source)", url: "https://www.deccanherald.com/amp/story/india%2Fkarnataka%2Fguidelines-released-for-free-travel-bus-scheme-for-women-in-karnataka-1225093.html", kind: "secondary", supports: "Covers women with Karnataka domicile; girl students included." },
      { id: "shakti-goodreturns", title: "Shakti scheme update: smart cards", publisher: "Goodreturns (news, not a government source)", url: "https://www.goodreturns.in/news/karnataka-shakti-scheme-goes-digital-smart-cards-for-free-bus-travel-soon-check-benefits-seva-si-1500631.html", kind: "secondary", supports: "NCMC-based Shakti smart cards proposed; apply through Seva Sindhu when rolled out." }
    ],
    status: "reverify",
    note: "Only news reports of the government order were found, so details are marked for re-verification.",
    lastVerified: CHECKED2
  },
  {
    id: "pm-vidyalaxmi",
    name: "PM-Vidyalaxmi education loan",
    kind: "loan",
    provider: "Department of Higher Education, Ministry of Education (through banks)",
    level: "central",
    category: "education",
    summary: "Collateral-free and guarantor-free education loans for students admitted on merit to designated Quality Higher Educational Institutions (QHEIs), with interest support for lower-income families.",
    whenText: "After you get admission to a listed institution, before fees are due.",
    relevance: [r("educationLevel", "in", ["ug", "pg", "diploma"])],
    requires: [r("occupation", "eq", "student")],
    notForYou: "For students admitted to a listed higher-education institution.",
    documents: [],
    steps: [
      "Check whether your institution is on the QHEI list (about 1,425 institutions as of July 2026).",
      "Apply through the PM-Vidyalaxmi portal, which routes the application to banks.",
      "If family income is up to \u20B98 lakh, ask for the 3% interest subvention; up to \u20B94.5 lakh in technical/professional courses, full interest subvention applies under PM-USP CSIS."
    ],
    link: { label: "PM-Vidyalaxmi on myScheme", url: "https://www.myscheme.gov.in/schemes/pmvs" },
    sources: [
      { id: "pmvl-guidelines", title: "PM-Vidyalaxmi Scheme Guidelines", publisher: "Department of Higher Education, Ministry of Education", url: "https://education.gov.in/sites/upload_files/mhrd/files/document-reports/PM_Vidyalaxmi_Scheme_Guidelines.pdf", kind: "primary", supports: "Collateral-free, guarantor-free loans; 3% interest subvention up to \u20B910 lakh (income up to \u20B98 lakh); 100% subvention under PM-USP CSIS up to \u20B94.5 lakh for technical/professional courses." },
      { id: "pmvl-pib", title: "PM-Vidyalaxmi backgrounder (July 2026)", publisher: "Press Information Bureau", url: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/jul/doc2026729936401.pdf", kind: "primary", supports: "Loans for students admitted on merit to designated QHEIs; currently 1,425 QHEIs." },
      { id: "pmvl-myscheme", title: "PM-Vidyalaxmi", publisher: "myScheme, Government of India", url: "https://www.myscheme.gov.in/schemes/pmvs", kind: "official-listing", supports: "Scheme listing and application guidance." }
    ],
    status: "verified",
    lastVerified: CHECKED2
  },
  // ───────────── A person loses a job ─────────────
  {
    id: "ncs",
    name: "National Career Service (job search and career counselling)",
    kind: "employment",
    provider: "Ministry of Labour and Employment",
    level: "central",
    category: "employment",
    summary: "The government\u2019s free job portal: search public and private jobs, job fairs, counselling and training information. Employment exchanges now work as career centres.",
    whenText: "As soon as you start looking for work.",
    cost: "Free \u2013 no fee at any stage",
    documents: [{ name: "Mobile number and an ID (Aadhaar-based registration)", sourceId: "ncs-brochure", status: "verified" }],
    steps: ["Register as a job seeker on ncs.gov.in (or at a Career Centre / Common Service Centre).", "Complete your profile with education and skills.", "Apply for jobs and check job-fair dates. Never pay anyone for an NCS job."],
    link: { label: "Open ncs.gov.in", url: "https://www.ncs.gov.in/" },
    sources: [
      { id: "ncs-brochure", title: "National Career Service brochure", publisher: "Ministry of Labour and Employment", url: "https://labour.gov.in/sites/default/files/55ae221915352NCSBrochure.pdf", kind: "primary", supports: "Links job-seekers, employers and counsellors through Aadhaar-based authentication; registration is online and free; CSCs as access points." },
      { id: "ncs-labour", title: "National Career Service", publisher: "Ministry of Labour and Employment", url: "https://labour.gov.in/ncs", kind: "primary", supports: "National ICT portal www.ncs.gov.in; career centres and job fairs." }
    ],
    status: "verified",
    lastVerified: CHECKED2
  },
  {
    id: "epf-withdrawal",
    name: "Withdraw your Provident Fund (EPF) after job loss",
    kind: "pension",
    provider: "Employees\u2019 Provident Fund Organisation (EPFO)",
    level: "central",
    category: "employment",
    summary: "If you were an EPF member, you can withdraw part of your PF balance when unemployed, and the rest after a waiting period.",
    whenText: "Part immediately; the rest after a waiting period (the rule is changing \u2013 see below).",
    relevance: [r("ev.hadEPF", "eq", "yes")],
    requires: [r("ev.hadEPF", "neq", "no")],
    notForYou: "Only for people whose employer deducted EPF (you have a UAN).",
    timing: { type: "epfUnemployment", dateField: "ev.jobLossDate" },
    documents: [],
    steps: [
      "Log in to the EPFO member portal with your UAN and check that Aadhaar, bank and KYC are verified.",
      "Submit the claim online; the date you left the job must be updated by your employer.",
      "Think before withdrawing everything: your PF is also your retirement savings."
    ],
    link: { label: "Open epfindia.gov.in", url: "https://www.epfindia.gov.in/" },
    sources: [
      { id: "epf-oct2025", title: "MoL&E emphasises benefits of EPFO reforms (15 Oct 2025)", publisher: "EPFO / Ministry of Labour and Employment", url: "https://www.epfindia.gov.in/site_docs/PDFs/EPFO_PRESS_RELEASES/PressBrief_MOL&EEmphasizesBenefitsOfEPFOReforms_15102025.pdf", kind: "primary", supports: "On unemployment, 75% of the PF balance can be withdrawn immediately; the remaining 25% after one year." },
      { id: "epf-nov2026", title: "EPFO approves systematic withdrawal plan (CBT, 19 Nov 2026)", publisher: "Moneylife (news, not a government source)", url: "https://www.moneylife.in/article/epfo-approves-systematic-withdrawal-plan-allowing-retirees-to-draw-pf-savings-in-instalments/82248.html", kind: "secondary", supports: "CBT approved cutting the wait for final settlement after unemployment from 12 months to two months." },
      { id: "epf-gazette", title: "EPF 90% withdrawal and 2-month final settlement: approved", publisher: "Kustodian (non-government explainer)", url: "https://kustodian.life/provident-fund/epfo-latest-news/epf-90-percent-withdrawal-approved", kind: "secondary", supports: "The changes start only from the date in a Gazette notification; none had been announced." }
    ],
    status: "reverify",
    note: "Rule in transition: a shorter 2-month wait was approved on 19 Nov 2026 but applies only once notified. SevaPath shows both and does not pick one.",
    lastVerified: CHECKED2
  },
  {
    id: "esic-abvky",
    name: "Atal Beemit Vyakti Kalyan Yojana \u2013 ESIC unemployment allowance",
    kind: "employment",
    provider: "Employees\u2019 State Insurance Corporation (ESIC)",
    level: "central",
    category: "employment",
    summary: "Cash relief for workers insured under ESI who become unemployed. It is separate from PF.",
    whenText: "After you become unemployed. The scheme currently runs until 30 June 2027.",
    relevance: [r("ev.hadESIC", "eq", "yes")],
    requires: [r("ev.hadESIC", "neq", "no")],
    notForYou: "Only for workers who were insured under ESI (ESIC was deducted from salary).",
    timing: { type: "validUntil", date: "2027-06-30", sourceId: "abvky-air" },
    documents: [],
    steps: ["Ask your ESIC branch office, or check esic.gov.in, for the conditions and how to claim."],
    link: { label: "Open esic.gov.in", url: "https://www.esic.gov.in/" },
    sources: [
      { id: "abvky-air", title: "Union Minister chairs 198th ESIC meeting (1 July 2026)", publisher: "All India Radio News (Prasar Bharati)", url: "https://newsonair.gov.in/union-minister-dr-mansukh-mandaviya-chairs-198th-esic-meeting-in-new-delhi/", kind: "primary", supports: "ABVKY, the unemployment allowance scheme for insured persons, extended till 30 June 2027." },
      { id: "abvky-pib2024", title: "ESIC extends ABVKY (2024)", publisher: "Press Information Bureau (via labour.gov.in)", url: "https://labour.gov.in/sites/default/files/pib2063239.pdf", kind: "primary", supports: "Scheme provides relief to insured persons rendered unemployed." }
    ],
    status: "verified",
    note: "Benefit amount and detailed conditions were not verified; ask your ESIC branch.",
    lastVerified: CHECKED2
  },
  // ───────────── Retirement ─────────────
  {
    id: "eps-pension-claim",
    name: "Claim your EPS pension (Form 10D)",
    kind: "pension",
    provider: "Employees\u2019 Provident Fund Organisation (EPFO)",
    level: "central",
    category: "senior",
    summary: "If you worked in an EPF-covered job, the Employees\u2019 Pension Scheme (EPS-95) can pay a monthly pension after retirement.",
    whenText: "On retirement. Confirm the age and service conditions with EPFO.",
    relevance: [r("ev.hadEPF", "eq", "yes")],
    requires: [r("ev.hadEPF", "neq", "no")],
    notForYou: "Only for people who were members of EPF/EPS through an employer.",
    documents: [{ name: "Form 10D", sourceId: "form10d", status: "verified" }],
    steps: [
      "Log in to the EPFO member portal with your UAN and check KYC.",
      "Submit Form 10D (pension claim) online, or offline through your last employer / EPFO regional office."
    ],
    link: { label: "Download Form 10D (EPFO)", url: "https://www.epfindia.gov.in/site_docs/PDFs/Downloads_PDFs/Form10D.pdf" },
    sources: [
      { id: "form10d", title: "Form 10D \u2013 EPS pension claim", publisher: "EPFO", url: "https://www.epfindia.gov.in/site_docs/PDFs/Downloads_PDFs/Form10D.pdf", kind: "primary", supports: "Official pension claim form." },
      { id: "eps-bt", title: "I\u2019m 58 and need pension income \u2013 how to claim EPS", publisher: "Business Today (news, not a government source)", url: "https://www.businesstoday.in/personal-finance/retirement-planning/story/im-58-and-need-pension-income-i-want-to-know-how-can-i-claim-eps-from-epfo-441564-2024-08-15", kind: "secondary", supports: "Form 10D can be submitted online from the unified portal; bank account must be linked with UAN." }
    ],
    status: "reverify",
    note: "Age and service conditions were found only in non-government guides, so they are marked for re-verification.",
    lastVerified: CHECKED2
  },
  {
    id: "jeevan-pramaan",
    name: "Annual life certificate (Jeevan Pramaan)",
    kind: "pension",
    provider: "Department of Pension & Pensioners\u2019 Welfare / your pension disbursing agency",
    level: "central",
    category: "senior",
    summary: "Pensioners must prove every year that they are alive to keep receiving pension. Jeevan Pramaan does this digitally with Aadhaar (including face authentication on a phone).",
    whenText: "Every November. Pensioners aged 80 and above can submit from 1 October.",
    relevance: [r("ev.receivesPension", "eq", "yes")],
    requires: [r("ev.receivesPension", "neq", "no")],
    notForYou: "Only for people who already receive a pension.",
    timing: { type: "annualWindow", start: "11-01", end: "11-30", earlyStart: { start: "10-01", ageGte: 80 }, sourceId: "dlc-uidai" },
    documents: [
      { name: "Aadhaar", status: "verified", sourceId: "dlc-uidai" }
    ],
    steps: ["Submit it digitally with Aadhaar on jeevanpramaan.gov.in."],
    link: { label: "Open jeevanpramaan.gov.in", url: "https://jeevanpramaan.gov.in/" },
    sources: [
      { id: "dlc-uidai", title: "FAQs \u2013 Digital Life Certificate", publisher: "UIDAI", url: "https://www.uidai.gov.in/images/FAQs_Digital_Life_Certificate.pdf", kind: "primary", supports: "Life certificate to be submitted in November every year; pensioners aged 80 and above from 1 October." },
      { id: "dlc-dot", title: "DoP&PW OM on face authentication for super-senior pensioners", publisher: "Department of Telecommunications (circulating DoP&PW OM)", url: "https://dotws.cdot.in/sites/default/files/DoT%20OM%20dated.pdf", kind: "primary", supports: "Digital life certificate through face authentication for pensioners aged 80+ from 1 October every year." }
    ],
    status: "verified",
    lastVerified: CHECKED2
  },
  {
    id: "rashtriya-vayoshri",
    name: "Rashtriya Vayoshri Yojana \u2013 free aids for senior citizens",
    kind: "health",
    provider: "Ministry of Social Justice and Empowerment (implemented with ALIMCO)",
    level: "central",
    category: "senior",
    summary: "Free physical aids and assisted-living devices (such as walking sticks, hearing aids, spectacles, dentures) for senior citizens with age-related disabilities.",
    whenText: "Any time; devices are distributed through assessment camps.",
    cost: "Free",
    requires: [r("age", "gte", 60)],
    notForYou: "For senior citizens aged 60 and above.",
    documents: [
      { name: "BPL card, or income certificate showing monthly income up to \u20B915,000", sourceId: "rvy-adip", status: "verified" }
    ],
    steps: ["Ask at your district social welfare office or a Common Service Centre about the next assessment camp.", "Attend the camp for assessment; devices are handed over at a later distribution camp."],
    link: { label: "Rashtriya Vayoshri Yojana (india.gov.in)", url: "https://www.india.gov.in/spotlight/rashtriya-vayoshri-yojana" },
    sources: [
      { id: "rvy-india", title: "Rashtriya Vayoshri Yojana", publisher: "National Portal of India", url: "https://www.india.gov.in/spotlight/rashtriya-vayoshri-yojana", kind: "primary", supports: "Scheme for BPL senior citizens; valid BPL card required for full benefits." },
      { id: "rvy-adip", title: "FAQ \u2013 ADIP and Rashtriya Vayoshri Yojana", publisher: "Department of Empowerment of Persons with Disabilities", url: "https://adip.depwd.gov.in/files/FAQ_English.pdf", kind: "primary", supports: "Senior citizens other than BPL with monthly income up to \u20B915,000 are also eligible; income certificate, BPL card or MGNREGA card accepted." }
    ],
    status: "verified",
    lastVerified: CHECKED2
  },
  {
    id: "elderline",
    name: "Elderline 14567 \u2013 national helpline for senior citizens",
    kind: "helpline",
    provider: "Ministry of Social Justice and Empowerment",
    level: "central",
    category: "senior",
    summary: "A toll-free helpline that gives senior citizens information, guidance, emotional support and help with problems. It coordinates services and referrals.",
    whenText: "Any time you need help or information.",
    cost: "Toll-free: 14567",
    requires: [r("age", "gte", 60)],
    notForYou: "For senior citizens (60+) and their families.",
    documents: [],
    steps: ["Dial 14567 from any phone.", "The helpline does not give money directly; it connects you to the right service."],
    link: { label: "PIB: Elderline 14567", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2314163" },
    sources: [
      { id: "elderline-pib", title: "ELDERLINE 14567 provides information, guidance and support", publisher: "Press Information Bureau (Ministry of Social Justice & Empowerment)", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2314163", kind: "primary", supports: "Toll-free 14567; information, guidance, emotional support; coordinates services and referrals; no direct financial assistance." }
    ],
    status: "verified",
    lastVerified: CHECKED2
  }
];
function serviceLink(s, state) {
  return state && s.linkByState?.[state] || s.link;
}
var SERVICE_MAP = Object.fromEntries(SERVICES.map((s) => [s.id, s]));
var LIFE_EVENTS = [
  {
    id: "baby",
    questions: [
      { key: "ev.babyStatus", kind: "choice", options: ["expecting", "born"] },
      { key: "ev.birthDate", kind: "date", showIf: (c) => c["ev.babyStatus"] === "born" },
      { key: "ev.birthPlace", kind: "choice", options: ["hospital", "home"], showIf: (c) => c["ev.babyStatus"] === "born" },
      { key: "state", kind: "state" },
      { key: "childOrder", kind: "choice", options: ["first", "second_girl", "other"] },
      { key: "bplCard", kind: "choice", options: ["yes", "no"] }
    ],
    items: [{ service: "birth-registration" }, { service: "newborn-vaccination" }, { service: "baal-aadhaar" }, { scheme: "pmmvy" }]
  },
  {
    id: "college",
    questions: [
      { key: "state", kind: "state" },
      { key: "gender", kind: "choice", options: ["female", "male", "other"] },
      { key: "educationLevel", kind: "choice", options: ["class12", "diploma", "ug", "pg"] },
      { key: "courseType", kind: "choice", options: ["technical", "general", "medical", "other"] },
      { key: "incomeBand", kind: "choice", options: ["lt1", "1to2.5", "2.5to4.5", "4.5to8", "gt8"] },
      // Only Karnataka's SSP uses category, so it is not asked elsewhere.
      { key: "category", kind: "choice", options: ["sc", "st", "obc", "general", "minority"], showIf: (c) => c["state"] === "Karnataka" }
    ],
    items: [{ scheme: "pm-usp-csss" }, { scheme: "aicte-pragati-degree" }, { scheme: "ka-ssp-postmatric" }, { service: "ka-student-bus-pass" }, { service: "ka-shakti" }, { service: "pm-vidyalaxmi" }]
  },
  {
    id: "job_loss",
    questions: [
      { key: "ev.jobLossDate", kind: "date" },
      { key: "ev.hadEPF", kind: "choice", options: ["yes", "no"] },
      { key: "ev.hadESIC", kind: "choice", options: ["yes", "no"] },
      { key: "state", kind: "state" },
      { key: "age", kind: "number" },
      // Only Karnataka's Yuva Nidhi depends on qualification.
      { key: "educationLevel", kind: "choice", options: ["graduate_done", "diploma_done", "none"], showIf: (c) => c["state"] === "Karnataka" }
    ],
    items: [{ service: "ncs" }, { service: "epf-withdrawal" }, { service: "esic-abvky" }, { scheme: "ka-yuva-nidhi" }, { scheme: "apy" }]
  },
  {
    id: "retirement",
    questions: [
      { key: "age", kind: "number" },
      { key: "ev.hadEPF", kind: "choice", options: ["yes", "no"] },
      { key: "ev.receivesPension", kind: "choice", options: ["yes", "no"] },
      { key: "bplCard", kind: "choice", options: ["yes", "no"] }
    ],
    items: [{ service: "eps-pension-claim" }, { service: "jeevan-pramaan" }, { scheme: "nsap-ignoaps" }, { scheme: "ab-pmjay-vay-vandana" }, { service: "rashtriya-vayoshri" }, { service: "elderline" }]
  }
];
var LIFE_EVENT_MAP = Object.fromEntries(LIFE_EVENTS.map((e) => [e.id, e]));
function eventDefaults(id, answers) {
  if (id === "college") return { force: { occupation: "student" }, fill: {} };
  if (id === "job_loss") return { force: { occupation: "unemployed" }, fill: {} };
  if (id === "retirement") return { force: { occupation: "retired" }, fill: {} };
  if (id === "baby") {
    const st = answers["ev.babyStatus"];
    return { force: st === "born" ? { pregnancy: "recent_birth" } : st === "expecting" ? { pregnancy: "pregnant" } : {}, fill: {} };
  }
  return { force: {}, fill: {} };
}
function eventProfile(id, profile, answers) {
  const { force, fill } = eventDefaults(id, answers);
  const known = Object.fromEntries(Object.entries(profile).filter(([, v]) => !isUnknown(v)));
  return { ...fill, ...known, ...force };
}
function addDays(date, days) {
  const d = /* @__PURE__ */ new Date(date + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}
function addMonths(date, months) {
  const d = /* @__PURE__ */ new Date(date + "T00:00:00Z");
  d.setUTCMonth(d.getUTCMonth() + months);
  return d.toISOString().slice(0, 10);
}
function computeTiming(t, ctx, now = Date.now()) {
  const today = istToday(now);
  if (t.type === "deadlineFromDate") {
    const base = ctx[t.dateField];
    if (typeof base !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(base)) return { kind: "needsDate" };
    const due = addDays(base, t.days);
    const left = istDaysUntil(due, now);
    return left >= 0 ? { kind: "due", date: due, daysLeft: left } : { kind: "overdue", date: due, daysAgo: -left };
  }
  if (t.type === "epfUnemployment") {
    const base = ctx[t.dateField];
    if (typeof base !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(base)) return { kind: "needsDate" };
    const fullCurrent = addMonths(base, 12);
    const fullProposed = addMonths(base, 2);
    return { kind: "epf", jobLossDate: base, fullCurrent, fullProposed, fullCurrentReached: istDaysUntil(fullCurrent, now) <= 0, fullProposedReached: istDaysUntil(fullProposed, now) <= 0 };
  }
  if (t.type === "annualWindow") {
    const age = Number(ctx["age"]);
    const startMD = t.earlyStart && age >= t.earlyStart.ageGte ? t.earlyStart.start : t.start;
    const year = Number(today.slice(0, 4));
    let start = `${year}-${startMD}`;
    let end = `${year}-${t.end}`;
    if (istDaysUntil(end, now) < 0) {
      start = `${year + 1}-${startMD}`;
      end = `${year + 1}-${t.end}`;
    }
    const open = istDaysUntil(start, now) <= 0 && istDaysUntil(end, now) >= 0;
    return { kind: "window", open, start, end };
  }
  return { kind: "validUntil", date: t.date, daysLeft: istDaysUntil(t.date, now) };
}
var DUE_SOON_DAYS = 30;
function evaluateLifeEvent(id, profile, answers, done = {}, now = Date.now()) {
  const ev = LIFE_EVENT_MAP[id];
  const merged = eventProfile(id, profile, answers);
  const ctx = { ...merged, ...answers };
  return ev.items.map((item) => {
    if ("scheme" in item) {
      const s = SCHEME_MAP[item.scheme];
      const e = evaluateScheme(s, merged);
      const key2 = `scheme:${s.id}`;
      const rel = s.relevance.map((rule) => evaluateRule(rule, merged));
      const reqUnmet = (s.relevanceRequires ?? []).some((rule) => evaluateRule(rule, merged) === "unmet");
      const notRelevant = reqUnmet || !rel.includes("met") && !rel.includes("unknown");
      let action2;
      if (done[key2]) action2 = "done";
      else if (e.bucket === "not_applicable" || notRelevant) action2 = "not_for_you";
      else if (e.bucket === "applicable") action2 = "recommended";
      else action2 = "check";
      return { key: key2, schemeId: s.id, action: action2, missing: e.missingFields };
    }
    const svc = SERVICE_MAP[item.service];
    const key = `service:${svc.id}`;
    const missing = /* @__PURE__ */ new Set();
    const reqResults = (svc.requires ?? []).map((rule) => evaluateRule(rule, ctx));
    (svc.requires ?? []).forEach((rule, i) => reqResults[i] === "unknown" && missing.add(rule.field));
    const relResults = (svc.relevance ?? []).map((rule) => evaluateRule(rule, ctx));
    (svc.relevance ?? []).forEach((rule, i) => relResults[i] === "unknown" && missing.add(rule.field));
    const timing = svc.timing ? computeTiming(svc.timing, ctx, now) : void 0;
    if (timing?.kind === "needsDate" && svc.timing && "dateField" in svc.timing) missing.add(svc.timing.dateField);
    let action;
    if (done[key]) action = "done";
    else if (reqResults.includes("unmet")) action = "not_for_you";
    else if (svc.relevance && !relResults.includes("met")) action = relResults.includes("unknown") ? "check" : "not_for_you";
    else if (reqResults.includes("unknown")) action = "check";
    else action = "recommended";
    if (action === "recommended" && timing) {
      if (timing.kind === "due" && timing.daysLeft <= DUE_SOON_DAYS) action = "do_now";
      if (timing.kind === "overdue") action = "do_now";
      if (timing.kind === "window" && timing.open) action = "do_now";
      if (timing.kind === "epf") action = "do_now";
    }
    if (action === "recommended" && svc.id === "birth-registration" && answers["ev.babyStatus"] === "born") action = "do_now";
    return { key, service: svc, action, timing, missing: [...missing] };
  });
}
function detectLifeEvent(text) {
  const t = ` ${text.toLowerCase()} `;
  const has3 = (w) => w.some((x) => t.includes(x));
  if (has3(["baby was born", "baby is born", "child was born", "child is born", "gave birth", "delivered a baby", "new born", "newborn", "birth certificate", "\u092C\u091A\u094D\u091A\u093E \u0939\u0941\u0906", "\u092C\u091A\u094D\u091A\u0947 \u0915\u093E \u091C\u0928\u094D\u092E", "\u091C\u0928\u094D\u092E \u092A\u094D\u0930\u092E\u093E\u0923", "\u0CAE\u0C97\u0CC1 \u0CB9\u0CC1\u0C9F\u0CCD\u0C9F\u0CBF\u0CA6\u0CC6", "\u0CAE\u0C97\u0CC1 \u0C9C\u0CA8\u0CBF\u0CB8\u0CBF\u0CA6\u0CC6", "\u0C9C\u0CA8\u0CA8 \u0CAA\u0CCD\u0CB0\u0CAE\u0CBE\u0CA3", "\u0B95\u0BC1\u0BB4\u0BA8\u0BCD\u0BA4\u0BC8 \u0BAA\u0BBF\u0BB1\u0BA8\u0BCD\u0BA4", "\u0C2C\u0C3F\u0C21\u0C4D\u0C21 \u0C2A\u0C41\u0C1F\u0C4D\u0C1F\u0C3F\u0C02\u0C26\u0C3F", "\u0D15\u0D41\u0D1E\u0D4D\u0D1E\u0D4D \u0D1C\u0D28\u0D3F\u0D1A\u0D4D\u0D1A\u0D41"])) return "baby";
  if (has3(["lost my job", "lost job", "laid off", "job loss", "fired from", "retrenched", "\u0928\u094C\u0915\u0930\u0940 \u091A\u0932\u0940 \u0917\u0908", "\u0928\u094C\u0915\u0930\u0940 \u091B\u0942\u091F", "\u0C95\u0CC6\u0CB2\u0CB8 \u0C95\u0CB3\u0CC6\u0CA6\u0CC1\u0C95\u0CCA\u0C82\u0CA1", "\u0C09\u0C26\u0C4D\u0C2F\u0C4B\u0C17\u0C02 \u0C2A\u0C4B\u0C2F\u0C3F\u0C02\u0C26\u0C3F", "\u0C09\u0C26\u0C4D\u0C2F\u0C4B\u0C17\u0C02 \u0C15\u0C4B\u0C32\u0C4D\u0C2A\u0C4B\u0C2F", "\u0D1C\u0D4B\u0D32\u0D3F \u0D28\u0D37\u0D4D\u0D1F\u0D2A\u0D4D\u0D2A\u0D46\u0D1F\u0D4D\u0D1F\u0D41", "\u0BB5\u0BC7\u0BB2\u0BC8\u0BAF\u0BC8 \u0B87\u0BB4\u0BA8\u0BCD"])) return "job_loss";
  if (has3(["retired", "retiring", "retirement", "\u0938\u0947\u0935\u093E\u0928\u093F\u0935\u0943\u0924\u094D\u0924", "\u0930\u093F\u091F\u093E\u092F\u0930", "\u0CA8\u0CBF\u0CB5\u0CC3\u0CA4\u0CCD\u0CA4", "\u0B93\u0BAF\u0BCD\u0BB5\u0BC1 \u0BAA\u0BC6\u0BB1\u0BCD\u0BB1", "\u0C2A\u0C26\u0C35\u0C40 \u0C35\u0C3F\u0C30\u0C2E\u0C23", "\u0D35\u0D3F\u0D30\u0D2E\u0D3F\u0D1A\u0D4D\u0D1A"])) return "retirement";
  if (has3(["joined college", "joining college", "got admission", "got admitted", "admission in", "first year of college", "starting college", "\u0915\u0949\u0932\u0947\u091C \u092E\u0947\u0902 \u0926\u093E\u0916\u093F\u0932\u093E", "\u092A\u094D\u0930\u0935\u0947\u0936 \u092E\u093F\u0932\u093E", "\u0C95\u0CBE\u0CB2\u0CC7\u0C9C\u0CBF\u0C97\u0CC6 \u0CB8\u0CC7\u0CB0", "\u0CAA\u0CCD\u0CB0\u0CB5\u0CC7\u0CB6 \u0CAA\u0CA1\u0CC6\u0CA6", "\u0B95\u0BB2\u0BCD\u0BB2\u0BC2\u0BB0\u0BBF\u0BAF\u0BBF\u0BB2\u0BCD \u0B9A\u0BC7\u0BB0\u0BCD\u0BA8\u0BCD\u0BA4", "\u0C15\u0C3E\u0C32\u0C47\u0C1C\u0C40\u0C32\u0C4B \u0C1A\u0C47\u0C30\u0C3E", "\u0D15\u0D4B\u0D33\u0D47\u0D1C\u0D3F\u0D7D \u0D1A\u0D47\u0D7C\u0D28\u0D4D\u0D28\u0D41"])) return "college";
  return null;
}

// shared/qa.ts
var norm2 = (s) => ` ${s.toLowerCase().replace(/[“”"'’‘?!.,:;()]/g, " ").replace(/\s+/g, " ")} `;
var SCHEME_ALIASES = {
  "pm-usp-csss": ["csss", "central sector scholarship", "central sector", "pm usp", "pm-usp", "college and university students scholarship"],
  "aicte-pragati-degree": ["pragati", "aicte pragati", "aicte scholarship", "\u092A\u094D\u0930\u0917\u0924\u093F", "\u0CAA\u0CCD\u0CB0\u0C97\u0CA4\u0CBF"],
  "ka-ssp-postmatric": ["ssp scholarship", "ssp post matric", "post matric", "post-matric", "karnataka scholarship", "state scholarship", "ssp"],
  "pm-kisan": ["pm kisan", "pm-kisan", "pmkisan", "kisan samman", "\u092A\u0940\u090F\u092E \u0915\u093F\u0938\u093E\u0928", "\u092A\u0940\u090F\u092E-\u0915\u093F\u0938\u093E\u0928", "\u0915\u093F\u0938\u093E\u0928 \u0938\u092E\u094D\u092E\u093E\u0928", "\u0CAA\u0CBF\u0C8E\u0C82 \u0C95\u0CBF\u0CB8\u0CBE\u0CA8\u0CCD", "\u0C95\u0CBF\u0CB8\u0CBE\u0CA8\u0CCD \u0CB8\u0CAE\u0CCD\u0CAE\u0CBE\u0CA8\u0CCD"],
  pmmvy: ["pmmvy", "matru vandana", "maternity benefit", "\u092E\u093E\u0924\u0943 \u0935\u0902\u0926\u0928\u093E", "\u092E\u093E\u0924\u0943\u0924\u094D\u0935", "\u0CAE\u0CBE\u0CA4\u0CC3 \u0CB5\u0C82\u0CA6\u0CA8\u0CBE", "\u0CB9\u0CC6\u0CB0\u0CBF\u0C97\u0CC6 \u0CAD\u0CA4\u0CCD\u0CAF\u0CC6"],
  "ka-gruha-lakshmi": ["gruha lakshmi", "gruhalakshmi", "griha lakshmi", "\u0917\u0943\u0939 \u0932\u0915\u094D\u0937\u094D\u092E\u0940", "\u0C97\u0CC3\u0CB9 \u0CB2\u0C95\u0CCD\u0CB7\u0CCD\u0CAE\u0CBF", "\u0C97\u0CC3\u0CB9\u0CB2\u0C95\u0CCD\u0CB7\u0CCD\u0CAE\u0CBF"],
  "ka-yuva-nidhi": ["yuva nidhi", "yuvanidhi", "unemployment allowance karnataka", "\u092F\u0941\u0935\u093E \u0928\u093F\u0927\u093F", "\u0CAF\u0CC1\u0CB5 \u0CA8\u0CBF\u0CA7\u0CBF", "\u0CAF\u0CC1\u0CB5\u0CA8\u0CBF\u0CA7\u0CBF"],
  apy: ["apy", "atal pension", "\u0905\u091F\u0932 \u092A\u0947\u0902\u0936\u0928", "\u0C85\u0C9F\u0CB2\u0CCD \u0CAA\u0CBF\u0C82\u0C9A\u0CA3\u0CBF"],
  "nsap-ignoaps": ["old age pension", "ignoaps", "vridha pension", "\u0935\u0943\u0926\u094D\u0927\u093E\u0935\u0938\u094D\u0925\u093E \u092A\u0947\u0902\u0936\u0928", "\u092C\u0941\u0922\u093C\u093E\u092A\u093E \u092A\u0947\u0902\u0936\u0928", "\u0CB5\u0CC3\u0CA6\u0CCD\u0CA7\u0CBE\u0CAA\u0CCD\u0CAF \u0CAA\u0CBF\u0C82\u0C9A\u0CA3\u0CBF"],
  "ab-pmjay-vay-vandana": ["vay vandana", "ayushman", "pmjay", "pm-jay", "health card 70", "\u0906\u092F\u0941\u0937\u094D\u092E\u093E\u0928", "\u0CB5\u0CAF \u0CB5\u0C82\u0CA6\u0CA8\u0CBE", "\u0C86\u0CAF\u0CC1\u0CB7\u0CCD\u0CAE\u0CBE\u0CA8\u0CCD"],
  "nsap-igndps": ["disability pension", "igndps", "\u0935\u093F\u0915\u0932\u093E\u0902\u0917 \u092A\u0947\u0902\u0936\u0928", "\u0926\u093F\u0935\u094D\u092F\u093E\u0902\u0917 \u092A\u0947\u0902\u0936\u0928", "\u0C85\u0C82\u0C97\u0CB5\u0CBF\u0C95\u0CB2 \u0CAA\u0CBF\u0C82\u0C9A\u0CA3\u0CBF"]
};
var SERVICE_ALIASES = {
  "birth-registration": ["birth certificate", "birth registration", "register birth", "register a birth", "register my baby", "ejanma", "\u091C\u0928\u094D\u092E \u092A\u094D\u0930\u092E\u093E\u0923", "\u091C\u0928\u094D\u092E \u092A\u0902\u091C\u0940\u0915\u0930\u0923", "\u0C9C\u0CA8\u0CA8 \u0CAA\u0CCD\u0CB0\u0CAE\u0CBE\u0CA3", "\u0C9C\u0CA8\u0CA8 \u0CA8\u0CCB\u0C82\u0CA6\u0CA3\u0CBF"],
  "newborn-vaccination": ["vaccination", "vaccine", "vaccines", "u-win", "uwin", "immunization", "immunisation", "\u091F\u0940\u0915\u093E", "\u091F\u0940\u0915\u093E\u0915\u0930\u0923", "\u0CB2\u0CB8\u0CBF\u0C95\u0CC6"],
  "baal-aadhaar": ["baal aadhaar", "bal aadhaar", "baby aadhaar", "child aadhaar", "aadhaar for my child", "aadhaar for child", "\u092C\u093E\u0932 \u0906\u0927\u093E\u0930", "\u0CAC\u0CBE\u0CB2 \u0C86\u0CA7\u0CBE\u0CB0\u0CCD"],
  "ka-student-bus-pass": ["bus pass", "student pass", "ksrtc pass", "\u092C\u0938 \u092A\u093E\u0938", "\u0CAC\u0CB8\u0CCD \u0CAA\u0CBE\u0CB8\u0CCD"],
  "ka-shakti": ["shakti", "free bus", "free travel", "\u0936\u0915\u094D\u0924\u093F", "\u0CB6\u0C95\u0CCD\u0CA4\u0CBF", "\u0C89\u0C9A\u0CBF\u0CA4 \u0CAC\u0CB8\u0CCD"],
  "pm-vidyalaxmi": ["education loan", "student loan", "vidyalaxmi", "vidya lakshmi", "vidyalakshmi", "\u0936\u093F\u0915\u094D\u0937\u093E \u090B\u0923", "\u090F\u091C\u0941\u0915\u0947\u0936\u0928 \u0932\u094B\u0928", "\u0CB6\u0CBF\u0C95\u0CCD\u0CB7\u0CA3 \u0CB8\u0CBE\u0CB2"],
  ncs: ["ncs", "national career service", "job portal", "find a job", "find job", "job search", "\u0928\u094C\u0915\u0930\u0940 \u0916\u094B\u091C", "\u0C89\u0CA6\u0CCD\u0CAF\u0CCB\u0C97 \u0CB9\u0CC1\u0CA1\u0CC1\u0C95"],
  "epf-withdrawal": ["pf withdrawal", "withdraw pf", "withdraw my pf", "provident fund", "epf", " pf ", "\u092A\u0940\u090F\u092B", "\u092D\u0935\u093F\u0937\u094D\u092F \u0928\u093F\u0927\u093F", "\u0CAA\u0CBF\u0C8E\u0CAB\u0CCD"],
  "esic-abvky": ["esic", "esi ", "abvky", "atal beemit", "unemployment allowance", "\u092C\u0947\u0930\u094B\u091C\u0917\u093E\u0930\u0940 \u092D\u0924\u094D\u0924\u093E", "\u0CA8\u0CBF\u0CB0\u0CC1\u0CA6\u0CCD\u0CAF\u0CCB\u0C97 \u0CAD\u0CA4\u0CCD\u0CAF\u0CC6"],
  "eps-pension-claim": ["eps pension", "eps", "form 10d", "pension claim", "epfo pension", "claim pension"],
  "jeevan-pramaan": ["life certificate", "jeevan pramaan", "jeevan praman", "digital life certificate", "\u091C\u0940\u0935\u0928 \u092A\u094D\u0930\u092E\u093E\u0923", "\u0C9C\u0CC0\u0CB5\u0CA8 \u0CAA\u0CCD\u0CB0\u0CAE\u0CBE\u0CA3"],
  "rashtriya-vayoshri": ["vayoshri", "hearing aid", "walking stick", "wheelchair for senior", "spectacles for senior", "aids for senior", "\u0935\u092F\u094B\u0936\u094D\u0930\u0940", "\u0CB5\u0CAF\u0CCB\u0CB6\u0CCD\u0CB0\u0CC0"],
  elderline: ["elderline", "14567", "senior citizen helpline", "elder helpline", "\u090F\u0932\u094D\u0921\u0930\u0932\u093E\u0907\u0928"]
};
var INTENT_WORDS = [
  ["documents", ["document", "documents", "papers", "paper", "proof", "what do i need", "what should i carry", "what to carry", "certificates needed", "\u0926\u0938\u094D\u0924\u093E\u0935\u0947\u091C", "\u0926\u0938\u094D\u0924\u093E\u0935\u0947\u091C\u093C", "\u0915\u093E\u0917\u091C", "\u0CA6\u0CBE\u0C96\u0CB2\u0CC6", "\u0CA6\u0CBE\u0C96\u0CB2\u0CBE\u0CA4\u0CBF"]],
  ["list", ["which schemes", "what schemes", "which scholarships", "what scholarships", "any scheme", "any scholarship", "schemes for me", "scholarships for me", "what can i get", "what am i eligible", "which services", "\u0915\u094C\u0928 \u0938\u0940 \u092F\u094B\u091C\u0928\u093E", "\u0915\u094C\u0928 \u0938\u0940 \u092F\u094B\u091C\u0928\u093E\u090F\u0902", "\u0915\u094C\u0928\u0938\u0940 \u092F\u094B\u091C\u0928\u093E", "\u0915\u094C\u0928 \u0938\u0940 \u091B\u093E\u0924\u094D\u0930\u0935\u0943\u0924\u094D\u0924\u093F", "\u0CAF\u0CBE\u0CB5 \u0CAF\u0CCB\u0C9C\u0CA8\u0CC6", "\u0CAF\u0CBE\u0CB5 \u0CB5\u0CBF\u0CA6\u0CCD\u0CAF\u0CBE\u0CB0\u0CCD\u0CA5\u0CBF\u0CB5\u0CC7\u0CA4\u0CA8"]],
  ["benefit", ["how much", "amount", "benefit", "money", "rupees", "what will i get", "what do i get", "\u0915\u093F\u0924\u0928\u093E", "\u0915\u093F\u0924\u0928\u0947", "\u0930\u093E\u0936\u093F", "\u092A\u0948\u0938\u093E", "\u0932\u093E\u092D", "\u0C8E\u0CB7\u0CCD\u0C9F\u0CC1", "\u0CAE\u0CCA\u0CA4\u0CCD\u0CA4", "\u0CB8\u0CCC\u0CB2\u0CAD\u0CCD\u0CAF", "\u0CB9\u0CA3"]],
  ["deadline", ["last date", "deadline", "due date", "closing date", "when can i apply", "when to apply", "is it open", "still open", "open now", "dates", "by when", "when", "\u0905\u0902\u0924\u093F\u092E \u0924\u093F\u0925\u093F", "\u0906\u0916\u093F\u0930\u0940 \u0924\u093E\u0930\u0940\u0916", "\u0924\u093E\u0930\u0940\u0916", "\u0915\u092C", "\u0C95\u0CCA\u0CA8\u0CC6\u0CAF \u0CA6\u0CBF\u0CA8\u0CBE\u0C82\u0C95", "\u0CA6\u0CBF\u0CA8\u0CBE\u0C82\u0C95", "\u0CAF\u0CBE\u0CB5\u0CBE\u0C97"]],
  ["eligibility", ["eligible", "eligibility", "qualify", "who can", "can i get", "can i apply", "am i", "conditions", "criteria", "\u092A\u093E\u0924\u094D\u0930", "\u092A\u093E\u0924\u094D\u0930\u0924\u093E", "\u092F\u094B\u0917\u094D\u092F", "\u0C85\u0CB0\u0CCD\u0CB9", "\u0C85\u0CB0\u0CCD\u0CB9\u0CA4\u0CC6"]],
  ["apply", ["how to", "how do i", "how can i", "how should i", "apply", "register", "registration process", "process", "steps", "procedure", "where to", "withdraw", "claim", "submit", "get it", "\u0915\u0948\u0938\u0947", "\u0906\u0935\u0947\u0926\u0928", "\u0CB9\u0CC7\u0C97\u0CC6", "\u0C85\u0CB0\u0CCD\u0C9C\u0CBF"]],
  ["helpline", ["helpline", "help line", "contact", "phone number", "call", "toll free", "help centre", "help center", "\u0939\u0947\u0932\u094D\u092A\u0932\u093E\u0907\u0928", "\u0938\u0902\u092A\u0930\u094D\u0915", "\u0CB8\u0CB9\u0CBE\u0CAF\u0CB5\u0CBE\u0CA3\u0CBF", "\u0CB8\u0C82\u0CAA\u0CB0\u0CCD\u0C95"]],
  ["about", ["what is", "what are", "tell me about", "explain", "about", "details of", "\u0915\u094D\u092F\u093E \u0939\u0948", "\u092C\u0924\u093E\u0907\u090F", "\u092C\u0924\u093E\u0913", "\u0C8F\u0CA8\u0CC1", "\u0CAC\u0C97\u0CCD\u0C97\u0CC6"]]
];
var QUESTION_START = /^(what|which|how|when|where|who|why|can|could|do|does|did|is|are|will|should|tell|explain|kya|kaise|kab|kaun|kahan)\b/i;
var QUESTION_WORDS = ["\u0915\u094D\u092F\u093E", "\u0915\u0948\u0938\u0947", "\u0915\u092C", "\u0915\u094C\u0928", "\u0915\u0939\u093E\u0901", "\u0915\u0939\u093E\u0902", "\u0915\u093F\u0924\u0928\u093E", "\u0915\u093F\u0924\u0928\u0947", "\u0C8F\u0CA8\u0CC1", "\u0CB9\u0CC7\u0C97\u0CC6", "\u0CAF\u0CBE\u0CB5\u0CBE\u0C97", "\u0CAF\u0CBE\u0CB5", "\u0C8E\u0CB2\u0CCD\u0CB2\u0CBF", "\u0CAF\u0CBE\u0CB0\u0CC1", "\u0C8E\u0CB7\u0CCD\u0C9F\u0CC1", "\u0CAC\u0CC7\u0C95\u0CC1?"];
var GENERIC_WORDS = ["scholarship", "scholarships", "scheme", "schemes", "yojana", "pension", "benefits", "\u092F\u094B\u091C\u0928\u093E", "\u092F\u094B\u091C\u0928\u093E\u090F\u0902", "\u092F\u094B\u091C\u0928\u093E\u090F\u0901", "\u091B\u093E\u0924\u094D\u0930\u0935\u0943\u0924\u094D\u0924\u093F", "\u092A\u0947\u0902\u0936\u0928", "\u0CB5\u0CBF\u0CA6\u0CCD\u0CAF\u0CBE\u0CB0\u0CCD\u0CA5\u0CBF\u0CB5\u0CC7\u0CA4\u0CA8", "\u0CAF\u0CCB\u0C9C\u0CA8\u0CC6", "\u0CAA\u0CBF\u0C82\u0C9A\u0CA3\u0CBF"];
var has2 = (t, words) => words.some((w) => t.includes(w.startsWith(" ") || w.endsWith(" ") ? w : ` ${w} `) || /[^\x00-\x7F]/.test(w) && t.includes(w));
function findTopic(text) {
  const t = norm2(text);
  if (/\b(nsp|ssp)\b/.test(t) && /(difference|vs|versus|which portal|nsp or ssp|ssp or nsp|what is nsp|what is ssp|portal)/.test(t)) return { kind: "portals" };
  if (/(national scholarship portal|state scholarship portal)/.test(t) && !/(csss|pragati|post matric)/.test(t)) return { kind: "portals" };
  if (/(sevapath|seva path|this app|this website|is this government|is my data|my data safe|privacy)/.test(t)) return { kind: "about-app" };
  let best;
  const consider = (topic, names) => {
    for (const n of names) {
      const nn = n.toLowerCase();
      if (has2(t, [nn]) && (!best || nn.length > best.len)) best = { topic, len: nn.length };
    }
  };
  for (const s of SCHEMES) consider({ kind: "scheme", id: s.id }, [s.shortName, s.name, ...SCHEME_ALIASES[s.id] ?? []]);
  for (const s of SERVICES) consider({ kind: "service", id: s.id }, [s.name, ...SERVICE_ALIASES[s.id] ?? []]);
  if (best) return best.topic;
  const ev = detectLifeEvent(text);
  if (ev) return { kind: "event", id: ev };
  return void 0;
}
function findIntent(text) {
  const t = norm2(text);
  for (const [intent, words] of INTENT_WORDS) if (has2(t, words)) return intent;
  return void 0;
}
function looksLikeQuestion(text) {
  const s = text.trim();
  const intent = findIntent(s);
  return s.includes("?") || QUESTION_START.test(s) || QUESTION_WORDS.some((w) => s.includes(w)) || intent !== void 0 && ["list", "documents", "deadline", "helpline", "benefit"].includes(intent);
}
var srcOf = (list, ids) => Array.from(new Set(ids.filter(Boolean))).map((id) => list.find((s) => s.id === id)).filter((s) => s && s.kind !== "secondary").slice(0, 2).map((s) => ({ title: s.title, publisher: s.publisher, url: s.url }));
var hostOf = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
};
var official = (url) => ({ url, host: hostOf(url) });
function answerable(topic, profile) {
  if (topic.kind === "scheme") {
    const s = SCHEME_MAP[topic.id];
    const out = ["eligibility", "documents", "deadline", "apply"];
    if (s.benefit.status === "verified") out.push("benefit");
    if (s.application.help) out.push("helpline");
    return out;
  }
  if (topic.kind === "service") {
    const s = SERVICE_MAP[topic.id];
    const out = [];
    if (s.requires?.length || s.relevance?.length) out.push("eligibility");
    if (s.documents.length) out.push("documents");
    out.push("apply");
    if (s.timing) out.push("deadline");
    void profile;
    return out;
  }
  return [];
}
function followUpsFor(topic, intent, profile, extra = [], ruledOut = false) {
  if (ruledOut) return dedupe([...extra, { type: "ask", intent: "list" }]).slice(0, 3);
  const next = {
    about: ["eligibility", "documents", "apply"],
    eligibility: ["documents", "apply", "deadline"],
    documents: ["apply", "deadline"],
    deadline: ["documents", "apply"],
    apply: ["documents", "deadline"],
    benefit: ["eligibility", "apply"],
    helpline: ["apply"]
  };
  const can = answerable(topic, profile);
  const asks = (next[intent] ?? ["eligibility", "documents", "apply"]).filter((i) => i !== intent && can.includes(i));
  return dedupe([...extra, ...asks.map((i) => ({ type: "ask", intent: i, topic }))]).slice(0, 3);
}
function dedupe(list) {
  const seen = /* @__PURE__ */ new Set();
  return list.filter((f) => {
    const k = JSON.stringify(f);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}
function relevantMissing(fields, profile) {
  return fields.filter((f) => {
    const q = QUESTIONS[f];
    return q && (!q.askIf || q.askIf(profile));
  });
}
function schemeAnswer(s, intent, profile, now) {
  const topic = { kind: "scheme", id: s.id };
  const base = { topic, titleVars: { name: s.shortName }, official: official(s.application.portal?.url ?? s.applyUrl) };
  const guide = { labelKey: "qa.fullGuide", to: `/services/${s.id}` };
  switch (intent) {
    case "eligibility": {
      const ev = evaluateScheme(s, profile);
      const ruledOut = ev.bucket === "not_applicable";
      const items = s.criteria.map((c) => ({ c, r: ev.criteria.find((x) => x.id === c.id)?.result ?? "unknown" })).filter(({ r: r2 }) => !ruledOut || r2 === "unmet").map(({ c, r: r2 }) => ({ text: c.label, mark: r2, note: c.status !== "verified" ? "reverify" : void 0 }));
      const lead = ev.bucket === "applicable" ? "qa.elig.applicable" : ruledOut ? "qa.elig.not" : "qa.elig.needs";
      const ask = ruledOut ? [] : relevantMissing(ev.missingFields, profile).slice(0, 1);
      return {
        ...base,
        intent,
        titleKey: "qa.t.eligibility",
        blocks: [{ k: "p", key: lead }, { k: "list", items }],
        sources: srcOf(s.sources, s.criteria.map((c) => c.sourceId)),
        links: ruledOut ? [] : [{ labelKey: "qa.checkFull", to: `/eligibility/${s.id}` }],
        askFields: ask,
        followUps: followUpsFor(topic, intent, profile, ask.map((f) => ({ type: "field", field: f })), ruledOut)
      };
    }
    case "documents": {
      const confirmed = s.documents.filter((d) => d.requirement !== "unconfirmed");
      const hidden = s.documents.length - confirmed.length;
      return {
        ...base,
        intent,
        titleKey: "qa.t.documents",
        blocks: [
          { k: "list", items: confirmed.map((d) => ({ text: d.name, mark: d.requirement === "mandatory" ? "required" : "conditional", note: d.requirement === "conditional" ? d.condition : void 0 })) },
          ...hidden ? [{ k: "p", key: "qa.docs.more" }] : []
        ],
        sources: srcOf(s.sources, confirmed.map((d) => d.sourceId)),
        links: [{ labelKey: "qa.openChecklist", to: `/checklist/${s.id}` }],
        followUps: followUpsFor(topic, intent, profile)
      };
    }
    case "deadline": {
      void schemeStatus(s, profile, now);
      return {
        ...base,
        intent,
        titleKey: "qa.t.deadline",
        blocks: [{ k: "status", schemeId: s.id }],
        sources: [],
        // the status line already links its official source
        links: [],
        followUps: followUpsFor(topic, intent, profile)
      };
    }
    case "apply":
      return {
        ...base,
        intent,
        titleKey: "qa.t.apply",
        blocks: [{ k: "steps", items: s.steps.slice(0, 5).map((st) => ({ title: st.title })) }],
        sources: srcOf(s.sources, s.steps.map((x) => x.sourceId)),
        links: [{ labelKey: "qa.openJourney", to: `/journey/${s.id}` }],
        followUps: followUpsFor(topic, intent, profile)
      };
    case "benefit":
      return {
        ...base,
        intent,
        titleKey: "qa.t.benefit",
        blocks: s.benefit.status === "verified" ? [{ k: "p", text: s.benefit.text }] : [{ k: "p", key: "qa.benefit.unconfirmed" }],
        sources: s.benefit.status === "verified" ? srcOf(s.sources, [s.benefit.sourceId]) : [],
        links: [],
        followUps: followUpsFor(topic, intent, profile)
      };
    case "helpline":
      return {
        ...base,
        intent,
        titleKey: "qa.t.helpline",
        blocks: [{ k: "p", text: s.application.help ?? "" }].filter((b) => b.text),
        sources: srcOf(s.sources, [s.application.windows[0]?.sourceId]),
        links: [],
        followUps: followUpsFor(topic, intent, profile)
      };
    default:
      return {
        ...base,
        intent: "about",
        titleKey: "qa.t.about",
        blocks: [{ k: "p", text: s.description }],
        sources: srcOf(s.sources, [s.sources.find((x) => x.kind === "primary")?.id ?? s.sources[0]?.id]),
        links: [guide],
        followUps: followUpsFor(topic, "about", profile)
      };
  }
}
function serviceAnswer(s, intent, profile) {
  const topic = { kind: "service", id: s.id };
  const link = serviceLink(s, profile.state);
  const base = { topic, titleVars: { name: s.name }, official: official(link.url), unverified: s.status !== "verified" };
  const firstOfficial = s.sources.find((x) => x.kind !== "secondary")?.id;
  const ev = eventLink(s.id);
  switch (intent) {
    case "eligibility": {
      const req = [...s.requires ?? [], ...s.relevance ?? []].map((r2) => evaluateRule(r2, profile));
      const lead = req.includes("unmet") ? "qa.svc.not" : req.includes("unknown") ? "qa.svc.maybe" : "qa.svc.yes";
      return {
        ...base,
        intent,
        titleKey: "qa.t.eligibility",
        blocks: [{ k: "p", key: lead }, ...s.notForYou ? [{ k: "p", text: s.notForYou }] : []],
        sources: srcOf(s.sources, [firstOfficial]),
        links: [],
        followUps: followUpsFor(topic, intent, profile, [], req.includes("unmet"))
      };
    }
    case "documents":
      return {
        ...base,
        intent,
        titleKey: "qa.t.documents",
        blocks: [{ k: "list", items: s.documents.map((d) => ({ text: d.name, mark: d.status === "verified" ? "required" : "check" })) }],
        sources: srcOf(s.sources, s.documents.map((d) => d.sourceId)),
        links: [],
        followUps: followUpsFor(topic, intent, profile)
      };
    case "deadline": {
      const tm = s.timing && (s.timing.type === "annualWindow" || s.timing.type === "validUntil") ? computeTiming(s.timing, profile) : void 0;
      return {
        ...base,
        intent,
        titleKey: "qa.t.deadline",
        blocks: [{ k: "p", text: s.whenText }, ...tm ? [{ k: "timing", serviceId: s.id, timing: tm }] : []],
        sources: srcOf(s.sources, [s.timing && "sourceId" in s.timing ? s.timing.sourceId : firstOfficial]),
        links: s.timing?.type === "deadlineFromDate" || s.timing?.type === "epfUnemployment" ? ev.map((l) => ({ ...l, labelKey: "qa.myDeadline" })) : [],
        followUps: followUpsFor(topic, intent, profile)
      };
    }
    case "apply":
      return {
        ...base,
        intent,
        titleKey: "qa.t.apply",
        blocks: [{ k: "steps", items: s.steps.map((x) => ({ title: x })) }],
        sources: srcOf(s.sources, [firstOfficial]),
        links: [],
        followUps: followUpsFor(topic, intent, profile, ev.length ? [{ type: "ask", intent: "event", topic: { kind: "event", id: ev[0].event } }] : [])
      };
    default:
      return {
        ...base,
        intent: "about",
        titleKey: "qa.t.about",
        blocks: [{ k: "p", text: s.summary }, ...s.cost ? [{ k: "p", key: "qa.svc.cost", vars: { cost: s.cost } }] : []],
        sources: srcOf(s.sources, [firstOfficial]),
        links: [],
        followUps: followUpsFor(topic, "about", profile)
      };
  }
}
function eventLink(serviceId) {
  const ev = Object.entries(LIFE_EVENT_MAP).find(([, e]) => e.items.some((i) => "service" in i && i.service === serviceId));
  return ev ? [{ labelKey: "qa.openEvent", labelVars: { event: ev[0] }, to: `/life-events/${ev[0]}#svc-${serviceId}`, event: ev[0] }] : [];
}
function eventAnswer(id, profile) {
  const items = evaluateLifeEvent(id, profile, {}, {}).filter((i) => i.action !== "not_for_you");
  return {
    intent: "event",
    topic: { kind: "event", id },
    titleKey: "qa.t.event",
    titleVars: { event: id },
    blocks: [{ k: "list", items: items.map((i) => ({ text: i.service?.name ?? SCHEME_MAP[i.schemeId].shortName, to: i.service ? `/life-events/${id}#svc-${i.service.id}` : `/services/${i.schemeId}` })) }],
    sources: [],
    links: [{ labelKey: "qa.openEvent", labelVars: { event: id }, to: `/life-events/${id}` }],
    followUps: []
  };
}
var GENERIC_TOPICS = [
  [["pension", "\u092A\u0947\u0902\u0936\u0928", "\u0CAA\u0CBF\u0C82\u0C9A\u0CA3\u0CBF"], [{ kind: "scheme", id: "nsap-ignoaps" }, { kind: "scheme", id: "apy" }, { kind: "service", id: "eps-pension-claim" }]],
  [["scholarship", "scholarships", "\u091B\u093E\u0924\u094D\u0930\u0935\u0943\u0924\u094D\u0924\u093F", "\u0CB5\u0CBF\u0CA6\u0CCD\u0CAF\u0CBE\u0CB0\u0CCD\u0CA5\u0CBF\u0CB5\u0CC7\u0CA4\u0CA8"], [{ kind: "scheme", id: "pm-usp-csss" }, { kind: "scheme", id: "aicte-pragati-degree" }, { kind: "scheme", id: "ka-ssp-postmatric" }]]
];
function listAnswer(profile, text = "") {
  const suggestions = GENERIC_TOPICS.find(([w]) => has2(norm2(text), w))?.[1] ?? [];
  const extra = suggestions.map((topic) => ({ type: "ask", intent: "about", topic }));
  const evals = evaluateAll(SCHEMES, profile).filter((e) => e.relevant && e.focus && e.bucket !== "not_applicable");
  const known = Object.values(profile).filter((v) => !isUnknown(v)).length;
  if (!evals.length) {
    return {
      intent: "list",
      titleKey: "qa.t.list",
      blocks: [{ k: "p", key: known ? "qa.list.none" : "qa.list.needProfile" }],
      sources: [],
      links: [],
      followUps: [{ type: "continue" }, ...extra].slice(0, 3)
    };
  }
  return {
    intent: "list",
    titleKey: "qa.t.list",
    blocks: [
      { k: "p", key: known < 3 ? "qa.list.rough" : "qa.list.lead", vars: { n: evals.length } },
      { k: "list", items: evals.slice(0, 5).map((e) => ({ text: SCHEME_MAP[e.schemeId].shortName, to: `/services/${e.schemeId}` })) }
    ],
    sources: [],
    links: [{ labelKey: "qa.seeResults", to: "/results" }],
    followUps: known < 3 ? [{ type: "continue" }] : evals.slice(0, 2).map((e) => ({ type: "ask", intent: "eligibility", topic: { kind: "scheme", id: e.schemeId } }))
  };
}
function answerQuestion(text, profile, lastTopic, now = Date.now()) {
  const topicHere = findTopic(text);
  const intent = findIntent(text);
  const question = looksLikeQuestion(text);
  if (!question && !(topicHere && intent)) return null;
  if (intent === "list") return listAnswer(profile, text);
  const generic = has2(norm2(text), GENERIC_WORDS);
  const shortFollowUp = text.trim().split(/\s+/).length <= 6 && !generic;
  const topic = topicHere ?? (intent && intent !== "about" && shortFollowUp ? lastTopic : void 0);
  if (!topic && generic) return listAnswer(profile, text);
  return answerFor(intent ?? "about", topic, profile, now);
}
function answerFor(intent, topic, profile, now = Date.now()) {
  if (topic?.kind === "portals") {
    return { intent: "portal", topic, titleKey: "qa.t.portals", blocks: [{ k: "p", key: "portal.nsp" }, { k: "p", key: "portal.ssp" }], sources: srcOf(SCHEME_MAP["ka-ssp-postmatric"].sources, ["ssp-portal"]).concat(srcOf(SCHEME_MAP["pm-usp-csss"].sources, ["nsp-announce"])), links: [], followUps: [{ type: "ask", intent: "list" }] };
  }
  if (topic?.kind === "about-app") {
    return { intent: "about", topic, titleKey: "qa.t.app", blocks: [{ k: "p", key: "app.independent" }, { k: "p", key: "qa.app.data" }], sources: [], links: [{ labelKey: "qa.privacy", to: "/privacy" }], followUps: [] };
  }
  if (topic?.kind === "event") return eventAnswer(topic.id, profile);
  if (topic?.kind === "scheme" && SCHEME_MAP[topic.id]) return schemeAnswer(SCHEME_MAP[topic.id], intent, profile, now);
  if (topic?.kind === "service" && SERVICE_MAP[topic.id]) return serviceAnswer(SERVICE_MAP[topic.id], intent, profile);
  if (intent === "list" || intent === "eligibility") return listAnswer(profile);
  return {
    intent: "about",
    titleKey: "qa.t.unknown",
    blocks: [{ k: "p", key: "qa.unknown" }],
    sources: [],
    links: [],
    official: official("https://www.myscheme.gov.in/"),
    followUps: [{ type: "continue" }]
  };
}

// server/index.ts
var ROOT = process.env.SEVAPATH_ROOT || process.cwd();
loadEnv(import_node_path.default.join(ROOT, ".env"));
var PORT = Number(process.env.PORT || 3e3);
var HOST = process.env.HOST || "127.0.0.1";
var PUBLIC_DIR = import_node_path.default.join(ROOT, "dist", "public");
var DATA_DIR = import_node_path.default.join(ROOT, "data");
var STORE_FILE = import_node_path.default.join(DATA_DIR, "progress.json");
function loadEnv(file) {
  try {
    for (const line of import_node_fs.default.readFileSync(file, "utf8").split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
    }
  } catch {
  }
}
var cache = null;
function readStore() {
  if (cache) return cache;
  try {
    cache = JSON.parse(import_node_fs.default.readFileSync(STORE_FILE, "utf8"));
  } catch {
    cache = {};
  }
  return cache;
}
function writeStore() {
  import_node_fs.default.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = STORE_FILE + ".tmp";
  import_node_fs.default.writeFileSync(tmp, JSON.stringify(cache ?? {}));
  import_node_fs.default.renameSync(tmp, STORE_FILE);
}
var store = {
  get: (id) => readStore()[id] ?? null,
  put: (id, data) => {
    readStore()[id] = { data, updatedAt: (/* @__PURE__ */ new Date()).toISOString() };
    writeStore();
  },
  del: (id) => {
    delete readStore()[id];
    writeStore();
  }
};
var hits = /* @__PURE__ */ new Map();
function limited(ip, bucket, max) {
  const k = `${bucket}:${ip}`;
  const now = Date.now();
  const arr = (hits.get(k) ?? []).filter((t) => now - t < 6e4);
  arr.push(now);
  hits.set(k, arr);
  return arr.length > max;
}
var ProfileIn = external_exports.record(external_exports.string().max(40), external_exports.union([external_exports.string().max(60), external_exports.number().min(0).max(130), external_exports.null()])).refine((o) => Object.keys(o).length <= 40);
var ExtractIn = external_exports.object({ text: external_exports.string().min(1).max(1e3), lang: external_exports.enum(["en", "hi", "kn", "ta", "te", "ml"]).default("en") });
var ProgressIn = external_exports.object({
  profile: ProfileIn,
  asked: external_exports.array(external_exports.string().max(40)).max(40),
  saved: external_exports.array(external_exports.string().max(60)).max(50),
  checklists: external_exports.record(external_exports.string().max(60), external_exports.record(external_exports.string().max(40), external_exports.boolean())),
  journeys: external_exports.record(external_exports.string().max(60), external_exports.record(external_exports.string().max(40), external_exports.boolean())),
  recent: external_exports.array(external_exports.string().max(60)).max(20),
  lifeEvents: external_exports.record(external_exports.enum(["baby", "college", "job_loss", "retirement"]), external_exports.object({
    answers: external_exports.record(external_exports.string().max(40), external_exports.union([external_exports.string().max(40), external_exports.number(), external_exports.null()])).refine((o) => Object.keys(o).length <= 20),
    done: external_exports.record(external_exports.string().max(80), external_exports.boolean())
  })).optional(),
  updatedAt: external_exports.number().optional()
});
var UUIDish = /^[0-9a-f-]{20,64}$/i;
var verifyCache = /* @__PURE__ */ new Map();
async function checkUrl(url) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 7e3);
  try {
    let res = await fetch(url, { method: "HEAD", redirect: "follow", signal: ctrl.signal, headers: { "User-Agent": "SevaPath-link-check/1.0" } });
    if (res.status === 405 || res.status === 403 || res.status === 501) {
      res = await fetch(url, { method: "GET", redirect: "follow", signal: ctrl.signal, headers: { "User-Agent": "SevaPath-link-check/1.0" } });
    }
    return { ok: res.status < 400, status: res.status, checkedAt: (/* @__PURE__ */ new Date()).toISOString() };
  } catch {
    return { ok: false, status: null, checkedAt: (/* @__PURE__ */ new Date()).toISOString() };
  } finally {
    clearTimeout(timer);
  }
}
var SEC_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "X-Frame-Options": "DENY",
  "Permissions-Policy": "camera=(), geolocation=(), microphone=(self)",
  "Content-Security-Policy": "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'"
};
function send(res, status, body, headers = {}) {
  const json = JSON.stringify(body);
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...SEC_HEADERS, ...headers });
  res.end(json);
}
async function readJson(req, limit = 64 * 1024) {
  const type = req.headers["content-type"] || "";
  if (!type.includes("application/json")) throw Object.assign(new Error("Content-Type must be application/json"), { status: 415 });
  let size = 0;
  const chunks = [];
  for await (const c of req) {
    size += c.length;
    if (size > limit) throw Object.assign(new Error("Payload too large"), { status: 413 });
    chunks.push(c);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
  } catch {
    throw Object.assign(new Error("Invalid JSON"), { status: 400 });
  }
}
function summary(s) {
  return { id: s.id, name: s.name, shortName: s.shortName, level: s.level, state: s.state, department: s.department, category: s.category, description: s.description, applyUrl: s.applyUrl, lastVerified: s.lastVerified };
}
function cleanProfile(p) {
  const out = {};
  for (const [k, v] of Object.entries(p)) if (v !== null && v !== void 0) out[k] = v;
  return out;
}
async function api(req, res, url) {
  const ip = (req.socket.remoteAddress || "unknown").replace("::ffff:", "");
  const method = req.method || "GET";
  const p = url.pathname.replace(/\/+$/, "");
  if (limited(ip, "all", 240)) return send(res, 429, { error: "Too many requests. Please wait a minute." });
  if (p === "/api/health" && method === "GET") {
    return send(res, 200, { ok: true, engine: geminiEnabled() ? "gemini" : "rules", dataset: DATASET_INFO });
  }
  if (p === "/api/services" && method === "GET") {
    const cat = url.searchParams.get("category");
    const q = (url.searchParams.get("q") || "").toLowerCase().slice(0, 100);
    const list = SCHEMES.filter((s) => (!cat || s.category === cat) && (!q || `${s.name} ${s.description}`.toLowerCase().includes(q)));
    return send(res, 200, { dataset: DATASET_INFO, services: list.map(summary) });
  }
  let m = p.match(/^\/api\/services\/([a-z0-9-]{1,60})$/);
  if (m && method === "GET") {
    const s = SCHEME_MAP[m[1]];
    return s ? send(res, 200, { dataset: DATASET_INFO, service: s }) : send(res, 404, { error: "Service not found" });
  }
  if (p === "/api/eligibility" && method === "POST") {
    const body = external_exports.object({ profile: ProfileIn }).safeParse(await readJson(req));
    if (!body.success) return send(res, 400, { error: "Invalid profile" });
    const profile = cleanProfile(body.data.profile);
    const evaluations = evaluateAll(SCHEMES, profile);
    const statuses = Object.fromEntries(SCHEMES.map((s) => {
      const st = schemeStatus(s, profile);
      return [s.id, { status: st.status, keyDate: st.keyDate, daysLeft: st.daysLeft, closingSoon: st.closingSoon, rolling: st.rolling, checkedOn: st.checkedOn }];
    }));
    return send(res, 200, { dataset: DATASET_INFO, today: istToday(), evaluations, statuses, note: "Guidance only. Eligibility is decided by the implementing department. Status is computed from stored official dates." });
  }
  if (p === "/api/assistant/extract" && method === "POST") {
    if (limited(ip, "extract", 30)) return send(res, 429, { error: "Too many requests. Please wait a minute." });
    const body = ExtractIn.safeParse(await readJson(req, 8 * 1024));
    if (!body.success) return send(res, 400, { error: "Invalid request" });
    const rules = parseSituation(body.data.text);
    const ai = await geminiExtract(body.data.text);
    if (ai) {
      return send(res, 200, { patch: { ...rules.patch, ...ai.patch }, mentionsDisability: ai.mentionsDisability || rules.mentionsDisability, engine: "gemini" });
    }
    return send(res, 200, { patch: rules.patch, mentionsDisability: rules.mentionsDisability, engine: "rules" });
  }
  if (p === "/api/assistant/answer" && method === "POST") {
    if (limited(ip, "answer", 60)) return send(res, 429, { error: "Too many requests. Please wait a minute." });
    const body = external_exports.object({ text: external_exports.string().min(1).max(1e3), profile: ProfileIn.default({}) }).safeParse(await readJson(req, 16 * 1024));
    if (!body.success) return send(res, 400, { error: "Invalid request" });
    const answer = answerQuestion(body.data.text, cleanProfile(body.data.profile));
    return send(res, 200, { answer, note: answer ? "Answer built only from the verified dataset. Text keys are translated by the client." : "Not a question: send it to /api/assistant/extract instead." });
  }
  if (p === "/api/assistant/report" && method === "POST") {
    if (limited(ip, "report", 60)) return send(res, 429, { error: "Too many requests. Please wait a minute." });
    const body = external_exports.object({ text: external_exports.string().min(1).max(1e3), profile: ProfileIn.default({}) }).safeParse(await readJson(req, 16 * 1024));
    if (!body.success) return send(res, 400, { error: "Invalid request" });
    const g = detectGrievance(body.data.text);
    if (!g) return send(res, 200, { answer: null });
    return send(res, 200, { answer: g.category ? grievanceAnswer(g.category, cleanProfile(body.data.profile)) : grievanceChooser() });
  }
  if (p === "/api/assistant/chat" && method === "POST") {
    if (limited(ip, "chat", 30)) return send(res, 429, { error: "Too many requests. Please wait a minute." });
    const body = external_exports.object({ text: external_exports.string().min(1).max(500) }).safeParse(await readJson(req, 8 * 1024));
    if (!body.success) return send(res, 400, { error: "Invalid request" });
    const kind = detectSmallTalk(body.data.text);
    if (kind) return send(res, 200, { answer: smallTalkAnswer(kind), engine: "fixed" });
    const reply = await geminiChat(body.data.text);
    return send(res, 200, { reply, engine: reply ? "gemini" : "none" });
  }
  if (p === "/api/status" && method === "GET") {
    const statuses = SCHEMES.map((s) => ({ id: s.id, name: s.shortName, portal: s.application.portal?.code, ...schemeStatus(s, {}) }));
    return send(res, 200, { today: istToday(), timezone: "Asia/Kolkata (closing dates end at 23:59:59 IST)", freshnessDays: FRESHNESS_DAYS, closingSoonDays: CLOSING_SOON_DAYS, statuses });
  }
  if (p === "/api/life-events" && method === "GET") {
    return send(res, 200, {
      checkedOn: SERVICES[0]?.lastVerified,
      events: LIFE_EVENTS.map((e) => ({ id: e.id, items: e.items })),
      services: SERVICES
    });
  }
  m = p.match(/^\/api\/life-events\/([a-z_]{1,20})$/);
  if (m && method === "POST") {
    if (!(m[1] in LIFE_EVENT_MAP)) return send(res, 404, { error: "Life event not found" });
    const body = external_exports.object({
      profile: ProfileIn,
      answers: external_exports.record(external_exports.string().max(40), external_exports.union([external_exports.string().max(40), external_exports.number(), external_exports.null()])).default({})
    }).safeParse(await readJson(req));
    if (!body.success) return send(res, 400, { error: "Invalid request" });
    const items = evaluateLifeEvent(m[1], cleanProfile(body.data.profile), body.data.answers);
    return send(res, 200, {
      today: istToday(),
      items: items.map((i) => ({ key: i.key, action: i.action, timing: i.timing, missing: i.missing, name: i.service?.name ?? SCHEME_MAP[i.schemeId]?.name })),
      note: "Guidance only. Decided by rules and dates from official sources; the department makes the final decision."
    });
  }
  m = p.match(/^\/api\/verify\/([a-z0-9-]{1,60})$/);
  if (m && method === "GET") {
    const s = SCHEME_MAP[m[1]] ?? SERVICE_MAP[m[1]];
    if (!s) return send(res, 404, { error: "Service not found" });
    const cached = verifyCache.get(s.id);
    if (cached && Date.now() - cached.at < 10 * 6e4) return send(res, 200, { results: cached.results, cached: true });
    if (limited(ip, "verify", 10)) return send(res, 429, { error: "Too many requests. Please wait a minute." });
    const entries = await Promise.all(s.sources.map(async (src) => [src.id, await checkUrl(src.url)]));
    const results = Object.fromEntries(entries);
    verifyCache.set(s.id, { at: Date.now(), results });
    return send(res, 200, { results, cached: false });
  }
  m = p.match(/^\/api\/progress\/([^/]+)$/);
  if (m) {
    const id = m[1];
    if (!UUIDish.test(id)) return send(res, 400, { error: "Invalid resume code" });
    if (limited(ip, "progress", 60)) return send(res, 429, { error: "Too many requests. Please wait a minute." });
    if (method === "GET") {
      const rec = store.get(id);
      return rec ? send(res, 200, rec) : send(res, 404, { error: "Not found" });
    }
    if (method === "PUT") {
      const body = ProgressIn.safeParse(await readJson(req));
      if (!body.success) return send(res, 400, { error: "Invalid progress data" });
      store.put(id, { ...body.data, profile: cleanProfile(body.data.profile) });
      return send(res, 200, { ok: true });
    }
    if (method === "DELETE") {
      store.del(id);
      return send(res, 200, { ok: true });
    }
  }
  return send(res, 404, { error: "Not found" });
}
var MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8"
};
function serveStatic(req, res, url) {
  let rel = decodeURIComponent(url.pathname);
  if (rel.includes("\0")) return send(res, 400, { error: "Bad path" });
  let file = import_node_path.default.normalize(import_node_path.default.join(PUBLIC_DIR, rel));
  if (!file.startsWith(PUBLIC_DIR)) return send(res, 403, { error: "Forbidden" });
  let isAsset = true;
  if (!import_node_fs.default.existsSync(file) || import_node_fs.default.statSync(file).isDirectory()) {
    file = import_node_path.default.join(PUBLIC_DIR, "index.html");
    isAsset = false;
  }
  const ext = import_node_path.default.extname(file);
  const gz = file + ".gz";
  const acceptsGzip = /\bgzip\b/.test(String(req.headers["accept-encoding"] || ""));
  const useGz = acceptsGzip && import_node_fs.default.existsSync(gz);
  res.writeHead(200, {
    "Content-Type": MIME[ext] || "application/octet-stream",
    "Cache-Control": isAsset && rel.startsWith("/assets/") ? "public, max-age=31536000, immutable" : "no-cache",
    ...useGz ? { "Content-Encoding": "gzip", Vary: "Accept-Encoding" } : {},
    ...SEC_HEADERS
  });
  import_node_fs.default.createReadStream(useGz ? gz : file).pipe(res);
}
var server = import_node_http.default.createServer(async (req, res) => {
  try {
    const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
    if (url.pathname.startsWith("/api/")) return await api(req, res, url);
    if (req.method !== "GET" && req.method !== "HEAD") return send(res, 405, { error: "Method not allowed" });
    return serveStatic(req, res, url);
  } catch (e) {
    const status = typeof e?.status === "number" ? e.status : 500;
    if (status === 500) console.error(e);
    if (!res.headersSent) send(res, status, { error: status === 500 ? "Server error" : e.message });
  }
});
server.listen(PORT, HOST, () => {
  console.log(`
  SevaPath running at http://${HOST === "0.0.0.0" ? "localhost" : HOST}:${PORT}`);
  console.log(`  Assistant engine: ${geminiEnabled() ? "Gemini (server-side)" : "rule-based demo mode (set GEMINI_API_KEY in .env to enable Gemini)"}`);
  console.log(`  Dataset: ${DATASET_INFO.count} services, checked ${DATASET_INFO.checkedOn}
`);
});
