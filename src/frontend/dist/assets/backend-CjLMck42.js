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
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);
var _client, _currentQuery, _currentQueryInitialState, _currentResult, _currentResultState, _currentResultOptions, _currentThenable, _selectError, _selectFn, _selectResult, _lastQueryWithDefinedData, _staleTimeoutId, _refetchIntervalId, _currentRefetchInterval, _trackedProps, _QueryObserver_instances, executeFetch_fn, updateStaleTimeout_fn, computeRefetchInterval_fn, updateRefetchInterval_fn, updateTimers_fn, clearStaleTimeout_fn, clearRefetchInterval_fn, updateQuery_fn, notify_fn, _a, _client2, _currentResult2, _currentMutation, _mutateOptions, _MutationObserver_instances, updateResult_fn, notify_fn2, _b;
import { P as ProtocolError, T as TimeoutWaitingForResponseErrorCode, m as utf8ToBytes, E as ExternalError, M as MissingRootKeyErrorCode, C as Certificate, n as lookupResultToBuffer, o as RequestStatusResponseStatus, U as UnknownError, p as RequestStatusDoneNoReplyErrorCode, q as RejectError, s as CertifiedRejectErrorCode, t as UNREACHABLE_ERROR, I as InputError, v as InvalidReadStateRequestErrorCode, w as ReadRequestType, x as Principal, y as IDL, z as MissingCanisterIdErrorCode, H as HttpAgent, A as encode, Q as QueryResponseStatus, B as UncertifiedRejectErrorCode, D as isV3ResponseBody, F as isV2ResponseBody, G as UncertifiedRejectUpdateErrorCode, J as UnexpectedErrorCode, K as decode, S as Subscribable, N as pendingThenable, V as resolveEnabled, W as shallowEqualObjects, X as resolveStaleTime, Y as noop, Z as environmentManager, _ as isValidTimeout, $ as timeUntilStale, a0 as timeoutManager, a1 as focusManager, a2 as fetchState, a3 as replaceData, a4 as notifyManager, a5 as hashKey, a6 as getDefaultState, r as reactExports, a7 as shouldThrowError, e as useQueryClient, u as useInternetIdentity, a8 as createActorWithConfig, a9 as Record, aa as Opt, ab as Vec, ac as Variant, ad as Service, ae as Func, af as Nat, ag as Text, ah as Bool, ai as Int, aj as Float64, ak as Nat8, al as Null, am as Principal$1 } from "./index-CCHKn2xg.js";
const FIVE_MINUTES_IN_MSEC = 5 * 60 * 1e3;
function defaultStrategy() {
  return chain(conditionalDelay(once(), 1e3), backoff(1e3, 1.2), timeout(FIVE_MINUTES_IN_MSEC));
}
function once() {
  let first = true;
  return async () => {
    if (first) {
      first = false;
      return true;
    }
    return false;
  };
}
function conditionalDelay(condition, timeInMsec) {
  return async (canisterId, requestId, status) => {
    if (await condition(canisterId, requestId, status)) {
      return new Promise((resolve) => setTimeout(resolve, timeInMsec));
    }
  };
}
function timeout(timeInMsec) {
  const end = Date.now() + timeInMsec;
  return async (_canisterId, requestId, status) => {
    if (Date.now() > end) {
      throw ProtocolError.fromCode(new TimeoutWaitingForResponseErrorCode(`Request timed out after ${timeInMsec} msec`, requestId, status));
    }
  };
}
function backoff(startingThrottleInMsec, backoffFactor) {
  let currentThrottling = startingThrottleInMsec;
  return () => new Promise((resolve) => setTimeout(() => {
    currentThrottling *= backoffFactor;
    resolve();
  }, currentThrottling));
}
function chain(...strategies) {
  return async (canisterId, requestId, status) => {
    for (const a of strategies) {
      await a(canisterId, requestId, status);
    }
  };
}
const DEFAULT_POLLING_OPTIONS = {
  preSignReadStateRequest: false
};
function hasProperty(value, property) {
  return Object.prototype.hasOwnProperty.call(value, property);
}
function isObjectWithProperty(value, property) {
  return value !== null && typeof value === "object" && hasProperty(value, property);
}
function hasFunction(value, property) {
  return hasProperty(value, property) && typeof value[property] === "function";
}
function isSignedReadStateRequestWithExpiry(value) {
  return isObjectWithProperty(value, "body") && isObjectWithProperty(value.body, "content") && value.body.content.request_type === ReadRequestType.ReadState && isObjectWithProperty(value.body.content, "ingress_expiry") && typeof value.body.content.ingress_expiry === "object" && value.body.content.ingress_expiry !== null && hasFunction(value.body.content.ingress_expiry, "toHash");
}
async function pollForResponse(agent, canisterId, requestId, options = {}) {
  const path = [utf8ToBytes("request_status"), requestId];
  let state;
  let currentRequest;
  const preSignReadStateRequest = options.preSignReadStateRequest ?? false;
  if (preSignReadStateRequest) {
    currentRequest = await constructRequest({
      paths: [path],
      agent,
      pollingOptions: options
    });
    state = await agent.readState(canisterId, { paths: [path] }, void 0, currentRequest);
  } else {
    state = await agent.readState(canisterId, { paths: [path] });
  }
  if (agent.rootKey == null) {
    throw ExternalError.fromCode(new MissingRootKeyErrorCode());
  }
  const cert = await Certificate.create({
    certificate: state.certificate,
    rootKey: agent.rootKey,
    canisterId,
    blsVerify: options.blsVerify,
    agent
  });
  const maybeBuf = lookupResultToBuffer(cert.lookup_path([...path, utf8ToBytes("status")]));
  let status;
  if (typeof maybeBuf === "undefined") {
    status = RequestStatusResponseStatus.Unknown;
  } else {
    status = new TextDecoder().decode(maybeBuf);
  }
  switch (status) {
    case RequestStatusResponseStatus.Replied: {
      return {
        reply: lookupResultToBuffer(cert.lookup_path([...path, "reply"])),
        certificate: cert
      };
    }
    case RequestStatusResponseStatus.Received:
    case RequestStatusResponseStatus.Unknown:
    case RequestStatusResponseStatus.Processing: {
      const strategy = options.strategy ?? defaultStrategy();
      await strategy(canisterId, requestId, status);
      return pollForResponse(agent, canisterId, requestId, {
        ...options,
        // Pass over either the strategy already provided or the new one created above
        strategy,
        request: currentRequest
      });
    }
    case RequestStatusResponseStatus.Rejected: {
      const rejectCode = new Uint8Array(lookupResultToBuffer(cert.lookup_path([...path, "reject_code"])))[0];
      const rejectMessage = new TextDecoder().decode(lookupResultToBuffer(cert.lookup_path([...path, "reject_message"])));
      const errorCodeBuf = lookupResultToBuffer(cert.lookup_path([...path, "error_code"]));
      const errorCode = errorCodeBuf ? new TextDecoder().decode(errorCodeBuf) : void 0;
      throw RejectError.fromCode(new CertifiedRejectErrorCode(requestId, rejectCode, rejectMessage, errorCode));
    }
    case RequestStatusResponseStatus.Done:
      throw UnknownError.fromCode(new RequestStatusDoneNoReplyErrorCode(requestId));
  }
  throw UNREACHABLE_ERROR;
}
async function constructRequest(options) {
  var _a2;
  const { paths, agent, pollingOptions } = options;
  if (pollingOptions.request && isSignedReadStateRequestWithExpiry(pollingOptions.request)) {
    return pollingOptions.request;
  }
  const request = await ((_a2 = agent.createReadStateRequest) == null ? void 0 : _a2.call(agent, {
    paths
  }, void 0));
  if (!isSignedReadStateRequestWithExpiry(request)) {
    throw InputError.fromCode(new InvalidReadStateRequestErrorCode(request));
  }
  return request;
}
const metadataSymbol = Symbol.for("ic-agent-metadata");
class Actor {
  /**
   * Get the Agent class this Actor would call, or undefined if the Actor would use
   * the default agent (global.ic.agent).
   * @param actor The actor to get the agent of.
   */
  static agentOf(actor) {
    return actor[metadataSymbol].config.agent;
  }
  /**
   * Get the interface of an actor, in the form of an instance of a Service.
   * @param actor The actor to get the interface of.
   */
  static interfaceOf(actor) {
    return actor[metadataSymbol].service;
  }
  static canisterIdOf(actor) {
    return Principal.from(actor[metadataSymbol].config.canisterId);
  }
  static createActorClass(interfaceFactory, options) {
    const service = interfaceFactory({ IDL });
    class CanisterActor extends Actor {
      constructor(config) {
        if (!config.canisterId) {
          throw InputError.fromCode(new MissingCanisterIdErrorCode(config.canisterId));
        }
        const canisterId = typeof config.canisterId === "string" ? Principal.fromText(config.canisterId) : config.canisterId;
        super({
          config: {
            ...DEFAULT_ACTOR_CONFIG,
            ...config,
            canisterId
          },
          service
        });
        for (const [methodName, func] of service._fields) {
          if (options == null ? void 0 : options.httpDetails) {
            func.annotations.push(ACTOR_METHOD_WITH_HTTP_DETAILS);
          }
          if (options == null ? void 0 : options.certificate) {
            func.annotations.push(ACTOR_METHOD_WITH_CERTIFICATE);
          }
          this[methodName] = _createActorMethod(this, methodName, func, config.blsVerify);
        }
      }
    }
    return CanisterActor;
  }
  /**
   * Creates an actor with the given interface factory and configuration.
   *
   * The [`@icp-sdk/bindgen`](https://js.icp.build/bindgen/) package can be used to generate the interface factory for your canister.
   * @param interfaceFactory - the interface factory for the actor, typically generated by the [`@icp-sdk/bindgen`](https://js.icp.build/bindgen/) package
   * @param configuration - the configuration for the actor
   * @returns an actor with the given interface factory and configuration
   * @example
   * Using the interface factory generated by the [`@icp-sdk/bindgen`](https://js.icp.build/bindgen/) package:
   * ```ts
   * import { Actor, HttpAgent } from '@icp-sdk/core/agent';
   * import { Principal } from '@icp-sdk/core/principal';
   * import { idlFactory } from './api/declarations/hello-world.did';
   *
   * const canisterId = Principal.fromText('rrkah-fqaaa-aaaaa-aaaaq-cai');
   *
   * const agent = await HttpAgent.create({
   *   host: 'https://icp-api.io',
   * });
   *
   * const actor = Actor.createActor(idlFactory, {
   *   agent,
   *   canisterId,
   * });
   *
   * const response = await actor.greet('world');
   * console.log(response);
   * ```
   * @example
   * Using the `createActor` wrapper function generated by the [`@icp-sdk/bindgen`](https://js.icp.build/bindgen/) package:
   * ```ts
   * import { HttpAgent } from '@icp-sdk/core/agent';
   * import { Principal } from '@icp-sdk/core/principal';
   * import { createActor } from './api/hello-world';
   *
   * const canisterId = Principal.fromText('rrkah-fqaaa-aaaaa-aaaaq-cai');
   *
   * const agent = await HttpAgent.create({
   *   host: 'https://icp-api.io',
   * });
   *
   * const actor = createActor(canisterId, {
   *   agent,
   * });
   *
   * const response = await actor.greet('world');
   * console.log(response);
   * ```
   */
  static createActor(interfaceFactory, configuration) {
    if (!configuration.canisterId) {
      throw InputError.fromCode(new MissingCanisterIdErrorCode(configuration.canisterId));
    }
    return new (this.createActorClass(interfaceFactory))(configuration);
  }
  /**
   * Returns an actor with methods that return the http response details along with the result
   * @param interfaceFactory - the interface factory for the actor
   * @param configuration - the configuration for the actor
   * @deprecated - use createActor with actorClassOptions instead
   */
  static createActorWithHttpDetails(interfaceFactory, configuration) {
    return new (this.createActorClass(interfaceFactory, { httpDetails: true }))(configuration);
  }
  /**
   * Returns an actor with methods that return the http response details along with the result
   * @param interfaceFactory - the interface factory for the actor
   * @param configuration - the configuration for the actor
   * @param actorClassOptions - options for the actor class extended details to return with the result
   */
  static createActorWithExtendedDetails(interfaceFactory, configuration, actorClassOptions = {
    httpDetails: true,
    certificate: true
  }) {
    return new (this.createActorClass(interfaceFactory, actorClassOptions))(configuration);
  }
  constructor(metadata) {
    this[metadataSymbol] = Object.freeze(metadata);
  }
}
function decodeReturnValue(types, msg) {
  const returnValues = decode(types, msg);
  switch (returnValues.length) {
    case 0:
      return void 0;
    case 1:
      return returnValues[0];
    default:
      return returnValues;
  }
}
const DEFAULT_ACTOR_CONFIG = {
  pollingOptions: DEFAULT_POLLING_OPTIONS
};
const ACTOR_METHOD_WITH_HTTP_DETAILS = "http-details";
const ACTOR_METHOD_WITH_CERTIFICATE = "certificate";
function _createActorMethod(actor, methodName, func, blsVerify) {
  let caller;
  if (func.annotations.includes("query") || func.annotations.includes("composite_query")) {
    caller = async (options, ...args) => {
      var _a2, _b2;
      options = {
        ...options,
        ...(_b2 = (_a2 = actor[metadataSymbol].config).queryTransform) == null ? void 0 : _b2.call(_a2, methodName, args, {
          ...actor[metadataSymbol].config,
          ...options
        })
      };
      const agent = options.agent || actor[metadataSymbol].config.agent || new HttpAgent();
      const cid = Principal.from(options.canisterId || actor[metadataSymbol].config.canisterId);
      const arg = encode(func.argTypes, args);
      const result = await agent.query(cid, {
        methodName,
        arg,
        effectiveCanisterId: options.effectiveCanisterId
      });
      const httpDetails = {
        ...result.httpDetails,
        requestDetails: result.requestDetails
      };
      switch (result.status) {
        case QueryResponseStatus.Rejected: {
          const uncertifiedRejectErrorCode = new UncertifiedRejectErrorCode(result.requestId, result.reject_code, result.reject_message, result.error_code, result.signatures);
          uncertifiedRejectErrorCode.callContext = {
            canisterId: cid,
            methodName,
            httpDetails
          };
          throw RejectError.fromCode(uncertifiedRejectErrorCode);
        }
        case QueryResponseStatus.Replied:
          return func.annotations.includes(ACTOR_METHOD_WITH_HTTP_DETAILS) ? {
            httpDetails,
            result: decodeReturnValue(func.retTypes, result.reply.arg)
          } : decodeReturnValue(func.retTypes, result.reply.arg);
      }
    };
  } else {
    caller = async (options, ...args) => {
      var _a2, _b2;
      options = {
        ...options,
        ...(_b2 = (_a2 = actor[metadataSymbol].config).callTransform) == null ? void 0 : _b2.call(_a2, methodName, args, {
          ...actor[metadataSymbol].config,
          ...options
        })
      };
      const agent = options.agent || actor[metadataSymbol].config.agent || HttpAgent.createSync();
      const { canisterId, effectiveCanisterId, pollingOptions } = {
        ...DEFAULT_ACTOR_CONFIG,
        ...actor[metadataSymbol].config,
        ...options
      };
      const cid = Principal.from(canisterId);
      const ecid = effectiveCanisterId !== void 0 ? Principal.from(effectiveCanisterId) : cid;
      const arg = encode(func.argTypes, args);
      const { requestId, response, requestDetails } = await agent.call(cid, {
        methodName,
        arg,
        effectiveCanisterId: ecid,
        nonce: options.nonce
      });
      let reply;
      let certificate;
      if (isV3ResponseBody(response.body)) {
        if (agent.rootKey == null) {
          throw ExternalError.fromCode(new MissingRootKeyErrorCode());
        }
        const cert = response.body.certificate;
        certificate = await Certificate.create({
          certificate: cert,
          rootKey: agent.rootKey,
          canisterId: ecid,
          blsVerify,
          agent
        });
        const path = [utf8ToBytes("request_status"), requestId];
        const status = new TextDecoder().decode(lookupResultToBuffer(certificate.lookup_path([...path, "status"])));
        switch (status) {
          case "replied":
            reply = lookupResultToBuffer(certificate.lookup_path([...path, "reply"]));
            break;
          case "rejected": {
            const rejectCode = new Uint8Array(lookupResultToBuffer(certificate.lookup_path([...path, "reject_code"])))[0];
            const rejectMessage = new TextDecoder().decode(lookupResultToBuffer(certificate.lookup_path([...path, "reject_message"])));
            const error_code_buf = lookupResultToBuffer(certificate.lookup_path([...path, "error_code"]));
            const error_code = error_code_buf ? new TextDecoder().decode(error_code_buf) : void 0;
            const certifiedRejectErrorCode = new CertifiedRejectErrorCode(requestId, rejectCode, rejectMessage, error_code);
            certifiedRejectErrorCode.callContext = {
              canisterId: cid,
              methodName,
              httpDetails: response
            };
            throw RejectError.fromCode(certifiedRejectErrorCode);
          }
        }
      } else if (isV2ResponseBody(response.body)) {
        const { reject_code, reject_message, error_code } = response.body;
        const errorCode = new UncertifiedRejectUpdateErrorCode(requestId, reject_code, reject_message, error_code);
        errorCode.callContext = {
          canisterId: cid,
          methodName,
          httpDetails: response
        };
        throw RejectError.fromCode(errorCode);
      }
      if (response.status === 202) {
        const pollOptions = {
          ...pollingOptions,
          blsVerify
        };
        const response2 = await pollForResponse(agent, ecid, requestId, pollOptions);
        certificate = response2.certificate;
        reply = response2.reply;
      }
      const shouldIncludeHttpDetails = func.annotations.includes(ACTOR_METHOD_WITH_HTTP_DETAILS);
      const shouldIncludeCertificate = func.annotations.includes(ACTOR_METHOD_WITH_CERTIFICATE);
      const httpDetails = { ...response, requestDetails };
      if (reply !== void 0) {
        if (shouldIncludeHttpDetails && shouldIncludeCertificate) {
          return {
            httpDetails,
            certificate,
            result: decodeReturnValue(func.retTypes, reply)
          };
        } else if (shouldIncludeCertificate) {
          return {
            certificate,
            result: decodeReturnValue(func.retTypes, reply)
          };
        } else if (shouldIncludeHttpDetails) {
          return {
            httpDetails,
            result: decodeReturnValue(func.retTypes, reply)
          };
        }
        return decodeReturnValue(func.retTypes, reply);
      } else {
        const errorCode = new UnexpectedErrorCode(`Call was returned undefined. We cannot determine if the call was successful or not. Return types: [${func.retTypes.map((t) => t.display()).join(",")}].`);
        errorCode.callContext = {
          canisterId: cid,
          methodName,
          httpDetails
        };
        throw UnknownError.fromCode(errorCode);
      }
    };
  }
  const handler = (...args) => caller({}, ...args);
  handler.withOptions = (options) => (...args) => caller(options, ...args);
  return handler;
}
var QueryObserver = (_a = class extends Subscribable {
  constructor(client, options) {
    super();
    __privateAdd(this, _QueryObserver_instances);
    __privateAdd(this, _client);
    __privateAdd(this, _currentQuery);
    __privateAdd(this, _currentQueryInitialState);
    __privateAdd(this, _currentResult);
    __privateAdd(this, _currentResultState);
    __privateAdd(this, _currentResultOptions);
    __privateAdd(this, _currentThenable);
    __privateAdd(this, _selectError);
    __privateAdd(this, _selectFn);
    __privateAdd(this, _selectResult);
    // This property keeps track of the last query with defined data.
    // It will be used to pass the previous data and query to the placeholder function between renders.
    __privateAdd(this, _lastQueryWithDefinedData);
    __privateAdd(this, _staleTimeoutId);
    __privateAdd(this, _refetchIntervalId);
    __privateAdd(this, _currentRefetchInterval);
    __privateAdd(this, _trackedProps, /* @__PURE__ */ new Set());
    this.options = options;
    __privateSet(this, _client, client);
    __privateSet(this, _selectError, null);
    __privateSet(this, _currentThenable, pendingThenable());
    this.bindMethods();
    this.setOptions(options);
  }
  bindMethods() {
    this.refetch = this.refetch.bind(this);
  }
  onSubscribe() {
    if (this.listeners.size === 1) {
      __privateGet(this, _currentQuery).addObserver(this);
      if (shouldFetchOnMount(__privateGet(this, _currentQuery), this.options)) {
        __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this);
      } else {
        this.updateResult();
      }
      __privateMethod(this, _QueryObserver_instances, updateTimers_fn).call(this);
    }
  }
  onUnsubscribe() {
    if (!this.hasListeners()) {
      this.destroy();
    }
  }
  shouldFetchOnReconnect() {
    return shouldFetchOn(
      __privateGet(this, _currentQuery),
      this.options,
      this.options.refetchOnReconnect
    );
  }
  shouldFetchOnWindowFocus() {
    return shouldFetchOn(
      __privateGet(this, _currentQuery),
      this.options,
      this.options.refetchOnWindowFocus
    );
  }
  destroy() {
    this.listeners = /* @__PURE__ */ new Set();
    __privateMethod(this, _QueryObserver_instances, clearStaleTimeout_fn).call(this);
    __privateMethod(this, _QueryObserver_instances, clearRefetchInterval_fn).call(this);
    __privateGet(this, _currentQuery).removeObserver(this);
  }
  setOptions(options) {
    const prevOptions = this.options;
    const prevQuery = __privateGet(this, _currentQuery);
    this.options = __privateGet(this, _client).defaultQueryOptions(options);
    if (this.options.enabled !== void 0 && typeof this.options.enabled !== "boolean" && typeof this.options.enabled !== "function" && typeof resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) !== "boolean") {
      throw new Error(
        "Expected enabled to be a boolean or a callback that returns a boolean"
      );
    }
    __privateMethod(this, _QueryObserver_instances, updateQuery_fn).call(this);
    __privateGet(this, _currentQuery).setOptions(this.options);
    if (prevOptions._defaulted && !shallowEqualObjects(this.options, prevOptions)) {
      __privateGet(this, _client).getQueryCache().notify({
        type: "observerOptionsUpdated",
        query: __privateGet(this, _currentQuery),
        observer: this
      });
    }
    const mounted = this.hasListeners();
    if (mounted && shouldFetchOptionally(
      __privateGet(this, _currentQuery),
      prevQuery,
      this.options,
      prevOptions
    )) {
      __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this);
    }
    this.updateResult();
    if (mounted && (__privateGet(this, _currentQuery) !== prevQuery || resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) !== resolveEnabled(prevOptions.enabled, __privateGet(this, _currentQuery)) || resolveStaleTime(this.options.staleTime, __privateGet(this, _currentQuery)) !== resolveStaleTime(prevOptions.staleTime, __privateGet(this, _currentQuery)))) {
      __privateMethod(this, _QueryObserver_instances, updateStaleTimeout_fn).call(this);
    }
    const nextRefetchInterval = __privateMethod(this, _QueryObserver_instances, computeRefetchInterval_fn).call(this);
    if (mounted && (__privateGet(this, _currentQuery) !== prevQuery || resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) !== resolveEnabled(prevOptions.enabled, __privateGet(this, _currentQuery)) || nextRefetchInterval !== __privateGet(this, _currentRefetchInterval))) {
      __privateMethod(this, _QueryObserver_instances, updateRefetchInterval_fn).call(this, nextRefetchInterval);
    }
  }
  getOptimisticResult(options) {
    const query = __privateGet(this, _client).getQueryCache().build(__privateGet(this, _client), options);
    const result = this.createResult(query, options);
    if (shouldAssignObserverCurrentProperties(this, result)) {
      __privateSet(this, _currentResult, result);
      __privateSet(this, _currentResultOptions, this.options);
      __privateSet(this, _currentResultState, __privateGet(this, _currentQuery).state);
    }
    return result;
  }
  getCurrentResult() {
    return __privateGet(this, _currentResult);
  }
  trackResult(result, onPropTracked) {
    return new Proxy(result, {
      get: (target, key) => {
        this.trackProp(key);
        onPropTracked == null ? void 0 : onPropTracked(key);
        if (key === "promise") {
          this.trackProp("data");
          if (!this.options.experimental_prefetchInRender && __privateGet(this, _currentThenable).status === "pending") {
            __privateGet(this, _currentThenable).reject(
              new Error(
                "experimental_prefetchInRender feature flag is not enabled"
              )
            );
          }
        }
        return Reflect.get(target, key);
      }
    });
  }
  trackProp(key) {
    __privateGet(this, _trackedProps).add(key);
  }
  getCurrentQuery() {
    return __privateGet(this, _currentQuery);
  }
  refetch({ ...options } = {}) {
    return this.fetch({
      ...options
    });
  }
  fetchOptimistic(options) {
    const defaultedOptions = __privateGet(this, _client).defaultQueryOptions(options);
    const query = __privateGet(this, _client).getQueryCache().build(__privateGet(this, _client), defaultedOptions);
    return query.fetch().then(() => this.createResult(query, defaultedOptions));
  }
  fetch(fetchOptions) {
    return __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this, {
      ...fetchOptions,
      cancelRefetch: fetchOptions.cancelRefetch ?? true
    }).then(() => {
      this.updateResult();
      return __privateGet(this, _currentResult);
    });
  }
  createResult(query, options) {
    var _a2;
    const prevQuery = __privateGet(this, _currentQuery);
    const prevOptions = this.options;
    const prevResult = __privateGet(this, _currentResult);
    const prevResultState = __privateGet(this, _currentResultState);
    const prevResultOptions = __privateGet(this, _currentResultOptions);
    const queryChange = query !== prevQuery;
    const queryInitialState = queryChange ? query.state : __privateGet(this, _currentQueryInitialState);
    const { state } = query;
    let newState = { ...state };
    let isPlaceholderData = false;
    let data;
    if (options._optimisticResults) {
      const mounted = this.hasListeners();
      const fetchOnMount = !mounted && shouldFetchOnMount(query, options);
      const fetchOptionally = mounted && shouldFetchOptionally(query, prevQuery, options, prevOptions);
      if (fetchOnMount || fetchOptionally) {
        newState = {
          ...newState,
          ...fetchState(state.data, query.options)
        };
      }
      if (options._optimisticResults === "isRestoring") {
        newState.fetchStatus = "idle";
      }
    }
    let { error, errorUpdatedAt, status } = newState;
    data = newState.data;
    let skipSelect = false;
    if (options.placeholderData !== void 0 && data === void 0 && status === "pending") {
      let placeholderData;
      if ((prevResult == null ? void 0 : prevResult.isPlaceholderData) && options.placeholderData === (prevResultOptions == null ? void 0 : prevResultOptions.placeholderData)) {
        placeholderData = prevResult.data;
        skipSelect = true;
      } else {
        placeholderData = typeof options.placeholderData === "function" ? options.placeholderData(
          (_a2 = __privateGet(this, _lastQueryWithDefinedData)) == null ? void 0 : _a2.state.data,
          __privateGet(this, _lastQueryWithDefinedData)
        ) : options.placeholderData;
      }
      if (placeholderData !== void 0) {
        status = "success";
        data = replaceData(
          prevResult == null ? void 0 : prevResult.data,
          placeholderData,
          options
        );
        isPlaceholderData = true;
      }
    }
    if (options.select && data !== void 0 && !skipSelect) {
      if (prevResult && data === (prevResultState == null ? void 0 : prevResultState.data) && options.select === __privateGet(this, _selectFn)) {
        data = __privateGet(this, _selectResult);
      } else {
        try {
          __privateSet(this, _selectFn, options.select);
          data = options.select(data);
          data = replaceData(prevResult == null ? void 0 : prevResult.data, data, options);
          __privateSet(this, _selectResult, data);
          __privateSet(this, _selectError, null);
        } catch (selectError) {
          __privateSet(this, _selectError, selectError);
        }
      }
    }
    if (__privateGet(this, _selectError)) {
      error = __privateGet(this, _selectError);
      data = __privateGet(this, _selectResult);
      errorUpdatedAt = Date.now();
      status = "error";
    }
    const isFetching = newState.fetchStatus === "fetching";
    const isPending = status === "pending";
    const isError = status === "error";
    const isLoading = isPending && isFetching;
    const hasData = data !== void 0;
    const result = {
      status,
      fetchStatus: newState.fetchStatus,
      isPending,
      isSuccess: status === "success",
      isError,
      isInitialLoading: isLoading,
      isLoading,
      data,
      dataUpdatedAt: newState.dataUpdatedAt,
      error,
      errorUpdatedAt,
      failureCount: newState.fetchFailureCount,
      failureReason: newState.fetchFailureReason,
      errorUpdateCount: newState.errorUpdateCount,
      isFetched: query.isFetched(),
      isFetchedAfterMount: newState.dataUpdateCount > queryInitialState.dataUpdateCount || newState.errorUpdateCount > queryInitialState.errorUpdateCount,
      isFetching,
      isRefetching: isFetching && !isPending,
      isLoadingError: isError && !hasData,
      isPaused: newState.fetchStatus === "paused",
      isPlaceholderData,
      isRefetchError: isError && hasData,
      isStale: isStale(query, options),
      refetch: this.refetch,
      promise: __privateGet(this, _currentThenable),
      isEnabled: resolveEnabled(options.enabled, query) !== false
    };
    const nextResult = result;
    if (this.options.experimental_prefetchInRender) {
      const hasResultData = nextResult.data !== void 0;
      const isErrorWithoutData = nextResult.status === "error" && !hasResultData;
      const finalizeThenableIfPossible = (thenable) => {
        if (isErrorWithoutData) {
          thenable.reject(nextResult.error);
        } else if (hasResultData) {
          thenable.resolve(nextResult.data);
        }
      };
      const recreateThenable = () => {
        const pending = __privateSet(this, _currentThenable, nextResult.promise = pendingThenable());
        finalizeThenableIfPossible(pending);
      };
      const prevThenable = __privateGet(this, _currentThenable);
      switch (prevThenable.status) {
        case "pending":
          if (query.queryHash === prevQuery.queryHash) {
            finalizeThenableIfPossible(prevThenable);
          }
          break;
        case "fulfilled":
          if (isErrorWithoutData || nextResult.data !== prevThenable.value) {
            recreateThenable();
          }
          break;
        case "rejected":
          if (!isErrorWithoutData || nextResult.error !== prevThenable.reason) {
            recreateThenable();
          }
          break;
      }
    }
    return nextResult;
  }
  updateResult() {
    const prevResult = __privateGet(this, _currentResult);
    const nextResult = this.createResult(__privateGet(this, _currentQuery), this.options);
    __privateSet(this, _currentResultState, __privateGet(this, _currentQuery).state);
    __privateSet(this, _currentResultOptions, this.options);
    if (__privateGet(this, _currentResultState).data !== void 0) {
      __privateSet(this, _lastQueryWithDefinedData, __privateGet(this, _currentQuery));
    }
    if (shallowEqualObjects(nextResult, prevResult)) {
      return;
    }
    __privateSet(this, _currentResult, nextResult);
    const shouldNotifyListeners = () => {
      if (!prevResult) {
        return true;
      }
      const { notifyOnChangeProps } = this.options;
      const notifyOnChangePropsValue = typeof notifyOnChangeProps === "function" ? notifyOnChangeProps() : notifyOnChangeProps;
      if (notifyOnChangePropsValue === "all" || !notifyOnChangePropsValue && !__privateGet(this, _trackedProps).size) {
        return true;
      }
      const includedProps = new Set(
        notifyOnChangePropsValue ?? __privateGet(this, _trackedProps)
      );
      if (this.options.throwOnError) {
        includedProps.add("error");
      }
      return Object.keys(__privateGet(this, _currentResult)).some((key) => {
        const typedKey = key;
        const changed = __privateGet(this, _currentResult)[typedKey] !== prevResult[typedKey];
        return changed && includedProps.has(typedKey);
      });
    };
    __privateMethod(this, _QueryObserver_instances, notify_fn).call(this, { listeners: shouldNotifyListeners() });
  }
  onQueryUpdate() {
    this.updateResult();
    if (this.hasListeners()) {
      __privateMethod(this, _QueryObserver_instances, updateTimers_fn).call(this);
    }
  }
}, _client = new WeakMap(), _currentQuery = new WeakMap(), _currentQueryInitialState = new WeakMap(), _currentResult = new WeakMap(), _currentResultState = new WeakMap(), _currentResultOptions = new WeakMap(), _currentThenable = new WeakMap(), _selectError = new WeakMap(), _selectFn = new WeakMap(), _selectResult = new WeakMap(), _lastQueryWithDefinedData = new WeakMap(), _staleTimeoutId = new WeakMap(), _refetchIntervalId = new WeakMap(), _currentRefetchInterval = new WeakMap(), _trackedProps = new WeakMap(), _QueryObserver_instances = new WeakSet(), executeFetch_fn = function(fetchOptions) {
  __privateMethod(this, _QueryObserver_instances, updateQuery_fn).call(this);
  let promise = __privateGet(this, _currentQuery).fetch(
    this.options,
    fetchOptions
  );
  if (!(fetchOptions == null ? void 0 : fetchOptions.throwOnError)) {
    promise = promise.catch(noop);
  }
  return promise;
}, updateStaleTimeout_fn = function() {
  __privateMethod(this, _QueryObserver_instances, clearStaleTimeout_fn).call(this);
  const staleTime = resolveStaleTime(
    this.options.staleTime,
    __privateGet(this, _currentQuery)
  );
  if (environmentManager.isServer() || __privateGet(this, _currentResult).isStale || !isValidTimeout(staleTime)) {
    return;
  }
  const time = timeUntilStale(__privateGet(this, _currentResult).dataUpdatedAt, staleTime);
  const timeout2 = time + 1;
  __privateSet(this, _staleTimeoutId, timeoutManager.setTimeout(() => {
    if (!__privateGet(this, _currentResult).isStale) {
      this.updateResult();
    }
  }, timeout2));
}, computeRefetchInterval_fn = function() {
  return (typeof this.options.refetchInterval === "function" ? this.options.refetchInterval(__privateGet(this, _currentQuery)) : this.options.refetchInterval) ?? false;
}, updateRefetchInterval_fn = function(nextInterval) {
  __privateMethod(this, _QueryObserver_instances, clearRefetchInterval_fn).call(this);
  __privateSet(this, _currentRefetchInterval, nextInterval);
  if (environmentManager.isServer() || resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) === false || !isValidTimeout(__privateGet(this, _currentRefetchInterval)) || __privateGet(this, _currentRefetchInterval) === 0) {
    return;
  }
  __privateSet(this, _refetchIntervalId, timeoutManager.setInterval(() => {
    if (this.options.refetchIntervalInBackground || focusManager.isFocused()) {
      __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this);
    }
  }, __privateGet(this, _currentRefetchInterval)));
}, updateTimers_fn = function() {
  __privateMethod(this, _QueryObserver_instances, updateStaleTimeout_fn).call(this);
  __privateMethod(this, _QueryObserver_instances, updateRefetchInterval_fn).call(this, __privateMethod(this, _QueryObserver_instances, computeRefetchInterval_fn).call(this));
}, clearStaleTimeout_fn = function() {
  if (__privateGet(this, _staleTimeoutId)) {
    timeoutManager.clearTimeout(__privateGet(this, _staleTimeoutId));
    __privateSet(this, _staleTimeoutId, void 0);
  }
}, clearRefetchInterval_fn = function() {
  if (__privateGet(this, _refetchIntervalId)) {
    timeoutManager.clearInterval(__privateGet(this, _refetchIntervalId));
    __privateSet(this, _refetchIntervalId, void 0);
  }
}, updateQuery_fn = function() {
  const query = __privateGet(this, _client).getQueryCache().build(__privateGet(this, _client), this.options);
  if (query === __privateGet(this, _currentQuery)) {
    return;
  }
  const prevQuery = __privateGet(this, _currentQuery);
  __privateSet(this, _currentQuery, query);
  __privateSet(this, _currentQueryInitialState, query.state);
  if (this.hasListeners()) {
    prevQuery == null ? void 0 : prevQuery.removeObserver(this);
    query.addObserver(this);
  }
}, notify_fn = function(notifyOptions) {
  notifyManager.batch(() => {
    if (notifyOptions.listeners) {
      this.listeners.forEach((listener) => {
        listener(__privateGet(this, _currentResult));
      });
    }
    __privateGet(this, _client).getQueryCache().notify({
      query: __privateGet(this, _currentQuery),
      type: "observerResultsUpdated"
    });
  });
}, _a);
function shouldLoadOnMount(query, options) {
  return resolveEnabled(options.enabled, query) !== false && query.state.data === void 0 && !(query.state.status === "error" && options.retryOnMount === false);
}
function shouldFetchOnMount(query, options) {
  return shouldLoadOnMount(query, options) || query.state.data !== void 0 && shouldFetchOn(query, options, options.refetchOnMount);
}
function shouldFetchOn(query, options, field) {
  if (resolveEnabled(options.enabled, query) !== false && resolveStaleTime(options.staleTime, query) !== "static") {
    const value = typeof field === "function" ? field(query) : field;
    return value === "always" || value !== false && isStale(query, options);
  }
  return false;
}
function shouldFetchOptionally(query, prevQuery, options, prevOptions) {
  return (query !== prevQuery || resolveEnabled(prevOptions.enabled, query) === false) && (!options.suspense || query.state.status !== "error") && isStale(query, options);
}
function isStale(query, options) {
  return resolveEnabled(options.enabled, query) !== false && query.isStaleByTime(resolveStaleTime(options.staleTime, query));
}
function shouldAssignObserverCurrentProperties(observer, optimisticResult) {
  if (!shallowEqualObjects(observer.getCurrentResult(), optimisticResult)) {
    return true;
  }
  return false;
}
var MutationObserver = (_b = class extends Subscribable {
  constructor(client, options) {
    super();
    __privateAdd(this, _MutationObserver_instances);
    __privateAdd(this, _client2);
    __privateAdd(this, _currentResult2);
    __privateAdd(this, _currentMutation);
    __privateAdd(this, _mutateOptions);
    __privateSet(this, _client2, client);
    this.setOptions(options);
    this.bindMethods();
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
  }
  bindMethods() {
    this.mutate = this.mutate.bind(this);
    this.reset = this.reset.bind(this);
  }
  setOptions(options) {
    var _a2;
    const prevOptions = this.options;
    this.options = __privateGet(this, _client2).defaultMutationOptions(options);
    if (!shallowEqualObjects(this.options, prevOptions)) {
      __privateGet(this, _client2).getMutationCache().notify({
        type: "observerOptionsUpdated",
        mutation: __privateGet(this, _currentMutation),
        observer: this
      });
    }
    if ((prevOptions == null ? void 0 : prevOptions.mutationKey) && this.options.mutationKey && hashKey(prevOptions.mutationKey) !== hashKey(this.options.mutationKey)) {
      this.reset();
    } else if (((_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.state.status) === "pending") {
      __privateGet(this, _currentMutation).setOptions(this.options);
    }
  }
  onUnsubscribe() {
    var _a2;
    if (!this.hasListeners()) {
      (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    }
  }
  onMutationUpdate(action) {
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
    __privateMethod(this, _MutationObserver_instances, notify_fn2).call(this, action);
  }
  getCurrentResult() {
    return __privateGet(this, _currentResult2);
  }
  reset() {
    var _a2;
    (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    __privateSet(this, _currentMutation, void 0);
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
    __privateMethod(this, _MutationObserver_instances, notify_fn2).call(this);
  }
  mutate(variables, options) {
    var _a2;
    __privateSet(this, _mutateOptions, options);
    (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    __privateSet(this, _currentMutation, __privateGet(this, _client2).getMutationCache().build(__privateGet(this, _client2), this.options));
    __privateGet(this, _currentMutation).addObserver(this);
    return __privateGet(this, _currentMutation).execute(variables);
  }
}, _client2 = new WeakMap(), _currentResult2 = new WeakMap(), _currentMutation = new WeakMap(), _mutateOptions = new WeakMap(), _MutationObserver_instances = new WeakSet(), updateResult_fn = function() {
  var _a2;
  const state = ((_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.state) ?? getDefaultState();
  __privateSet(this, _currentResult2, {
    ...state,
    isPending: state.status === "pending",
    isSuccess: state.status === "success",
    isError: state.status === "error",
    isIdle: state.status === "idle",
    mutate: this.mutate,
    reset: this.reset
  });
}, notify_fn2 = function(action) {
  notifyManager.batch(() => {
    var _a2, _b2, _c, _d, _e, _f, _g, _h;
    if (__privateGet(this, _mutateOptions) && this.hasListeners()) {
      const variables = __privateGet(this, _currentResult2).variables;
      const onMutateResult = __privateGet(this, _currentResult2).context;
      const context = {
        client: __privateGet(this, _client2),
        meta: this.options.meta,
        mutationKey: this.options.mutationKey
      };
      if ((action == null ? void 0 : action.type) === "success") {
        try {
          (_b2 = (_a2 = __privateGet(this, _mutateOptions)).onSuccess) == null ? void 0 : _b2.call(
            _a2,
            action.data,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
        try {
          (_d = (_c = __privateGet(this, _mutateOptions)).onSettled) == null ? void 0 : _d.call(
            _c,
            action.data,
            null,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
      } else if ((action == null ? void 0 : action.type) === "error") {
        try {
          (_f = (_e = __privateGet(this, _mutateOptions)).onError) == null ? void 0 : _f.call(
            _e,
            action.error,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
        try {
          (_h = (_g = __privateGet(this, _mutateOptions)).onSettled) == null ? void 0 : _h.call(
            _g,
            void 0,
            action.error,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
      }
    }
    this.listeners.forEach((listener) => {
      listener(__privateGet(this, _currentResult2));
    });
  });
}, _b);
var IsRestoringContext = reactExports.createContext(false);
var useIsRestoring = () => reactExports.useContext(IsRestoringContext);
IsRestoringContext.Provider;
function createValue() {
  let isReset = false;
  return {
    clearReset: () => {
      isReset = false;
    },
    reset: () => {
      isReset = true;
    },
    isReset: () => {
      return isReset;
    }
  };
}
var QueryErrorResetBoundaryContext = reactExports.createContext(createValue());
var useQueryErrorResetBoundary = () => reactExports.useContext(QueryErrorResetBoundaryContext);
var ensurePreventErrorBoundaryRetry = (options, errorResetBoundary, query) => {
  const throwOnError = (query == null ? void 0 : query.state.error) && typeof options.throwOnError === "function" ? shouldThrowError(options.throwOnError, [query.state.error, query]) : options.throwOnError;
  if (options.suspense || options.experimental_prefetchInRender || throwOnError) {
    if (!errorResetBoundary.isReset()) {
      options.retryOnMount = false;
    }
  }
};
var useClearResetErrorBoundary = (errorResetBoundary) => {
  reactExports.useEffect(() => {
    errorResetBoundary.clearReset();
  }, [errorResetBoundary]);
};
var getHasError = ({
  result,
  errorResetBoundary,
  throwOnError,
  query,
  suspense
}) => {
  return result.isError && !errorResetBoundary.isReset() && !result.isFetching && query && (suspense && result.data === void 0 || shouldThrowError(throwOnError, [result.error, query]));
};
var ensureSuspenseTimers = (defaultedOptions) => {
  if (defaultedOptions.suspense) {
    const MIN_SUSPENSE_TIME_MS = 1e3;
    const clamp = (value) => value === "static" ? value : Math.max(value ?? MIN_SUSPENSE_TIME_MS, MIN_SUSPENSE_TIME_MS);
    const originalStaleTime = defaultedOptions.staleTime;
    defaultedOptions.staleTime = typeof originalStaleTime === "function" ? (...args) => clamp(originalStaleTime(...args)) : clamp(originalStaleTime);
    if (typeof defaultedOptions.gcTime === "number") {
      defaultedOptions.gcTime = Math.max(
        defaultedOptions.gcTime,
        MIN_SUSPENSE_TIME_MS
      );
    }
  }
};
var willFetch = (result, isRestoring) => result.isLoading && result.isFetching && !isRestoring;
var shouldSuspend = (defaultedOptions, result) => (defaultedOptions == null ? void 0 : defaultedOptions.suspense) && result.isPending;
var fetchOptimistic = (defaultedOptions, observer, errorResetBoundary) => observer.fetchOptimistic(defaultedOptions).catch(() => {
  errorResetBoundary.clearReset();
});
function useBaseQuery(options, Observer, queryClient) {
  var _a2, _b2, _c, _d;
  const isRestoring = useIsRestoring();
  const errorResetBoundary = useQueryErrorResetBoundary();
  const client = useQueryClient();
  const defaultedOptions = client.defaultQueryOptions(options);
  (_b2 = (_a2 = client.getDefaultOptions().queries) == null ? void 0 : _a2._experimental_beforeQuery) == null ? void 0 : _b2.call(
    _a2,
    defaultedOptions
  );
  const query = client.getQueryCache().get(defaultedOptions.queryHash);
  defaultedOptions._optimisticResults = isRestoring ? "isRestoring" : "optimistic";
  ensureSuspenseTimers(defaultedOptions);
  ensurePreventErrorBoundaryRetry(defaultedOptions, errorResetBoundary, query);
  useClearResetErrorBoundary(errorResetBoundary);
  const isNewCacheEntry = !client.getQueryCache().get(defaultedOptions.queryHash);
  const [observer] = reactExports.useState(
    () => new Observer(
      client,
      defaultedOptions
    )
  );
  const result = observer.getOptimisticResult(defaultedOptions);
  const shouldSubscribe = !isRestoring && options.subscribed !== false;
  reactExports.useSyncExternalStore(
    reactExports.useCallback(
      (onStoreChange) => {
        const unsubscribe = shouldSubscribe ? observer.subscribe(notifyManager.batchCalls(onStoreChange)) : noop;
        observer.updateResult();
        return unsubscribe;
      },
      [observer, shouldSubscribe]
    ),
    () => observer.getCurrentResult(),
    () => observer.getCurrentResult()
  );
  reactExports.useEffect(() => {
    observer.setOptions(defaultedOptions);
  }, [defaultedOptions, observer]);
  if (shouldSuspend(defaultedOptions, result)) {
    throw fetchOptimistic(defaultedOptions, observer, errorResetBoundary);
  }
  if (getHasError({
    result,
    errorResetBoundary,
    throwOnError: defaultedOptions.throwOnError,
    query,
    suspense: defaultedOptions.suspense
  })) {
    throw result.error;
  }
  (_d = (_c = client.getDefaultOptions().queries) == null ? void 0 : _c._experimental_afterQuery) == null ? void 0 : _d.call(
    _c,
    defaultedOptions,
    result
  );
  if (defaultedOptions.experimental_prefetchInRender && !environmentManager.isServer() && willFetch(result, isRestoring)) {
    const promise = isNewCacheEntry ? (
      // Fetch immediately on render in order to ensure `.promise` is resolved even if the component is unmounted
      fetchOptimistic(defaultedOptions, observer, errorResetBoundary)
    ) : (
      // subscribe to the "cache promise" so that we can finalize the currentThenable once data comes in
      query == null ? void 0 : query.promise
    );
    promise == null ? void 0 : promise.catch(noop).finally(() => {
      observer.updateResult();
    });
  }
  return !defaultedOptions.notifyOnChangeProps ? observer.trackResult(result) : result;
}
function useQuery(options, queryClient) {
  return useBaseQuery(options, QueryObserver);
}
function useMutation(options, queryClient) {
  const client = useQueryClient();
  const [observer] = reactExports.useState(
    () => new MutationObserver(
      client,
      options
    )
  );
  reactExports.useEffect(() => {
    observer.setOptions(options);
  }, [observer, options]);
  const result = reactExports.useSyncExternalStore(
    reactExports.useCallback(
      (onStoreChange) => observer.subscribe(notifyManager.batchCalls(onStoreChange)),
      [observer]
    ),
    () => observer.getCurrentResult(),
    () => observer.getCurrentResult()
  );
  const mutate = reactExports.useCallback(
    (variables, mutateOptions) => {
      observer.mutate(variables, mutateOptions).catch(noop);
    },
    [observer]
  );
  if (result.error && shouldThrowError(observer.options.throwOnError, [result.error])) {
    throw result.error;
  }
  return { ...result, mutate, mutateAsync: result.mutate };
}
function hasAccessControl(actor) {
  return typeof actor === "object" && actor !== null && "_initializeAccessControl" in actor;
}
const ACTOR_QUERY_KEY = "actor";
function useActor(createActor2) {
  const { identity, isAuthenticated } = useInternetIdentity();
  const queryClient = useQueryClient();
  const actorQuery = useQuery({
    queryKey: [ACTOR_QUERY_KEY, identity == null ? void 0 : identity.getPrincipal().toString()],
    queryFn: async () => {
      if (!isAuthenticated) {
        return await createActorWithConfig(createActor2);
      }
      const actorOptions = {
        agentOptions: {
          identity
        }
      };
      const actor = await createActorWithConfig(createActor2, actorOptions);
      if (hasAccessControl(actor)) {
        await actor._initializeAccessControl();
      }
      return actor;
    },
    // Only refetch when identity changes
    staleTime: Number.POSITIVE_INFINITY,
    // This will cause the actor to be recreated when the identity changes
    enabled: true
  });
  reactExports.useEffect(() => {
    if (actorQuery.data) {
      queryClient.invalidateQueries({
        predicate: (query) => {
          return !query.queryKey.includes(ACTOR_QUERY_KEY);
        }
      });
      queryClient.refetchQueries({
        predicate: (query) => {
          return !query.queryKey.includes(ACTOR_QUERY_KEY);
        }
      });
    }
  }, [actorQuery.data, queryClient]);
  return {
    actor: actorQuery.data || null,
    isFetching: actorQuery.isFetching
  };
}
const _ImmutableObjectStorageCreateCertificateResult = Record({
  "method": Text,
  "blob_hash": Text
});
const _ImmutableObjectStorageRefillInformation = Record({
  "proposed_top_up_amount": Opt(Nat)
});
const _ImmutableObjectStorageRefillResult = Record({
  "success": Opt(Bool),
  "topped_up_amount": Opt(Nat)
});
const BlogCategory = Record({
  "id": Nat,
  "name": Text,
  "slug": Text
});
const BlogComment = Record({
  "id": Nat,
  "isApproved": Bool,
  "likeCount": Nat,
  "isDeleted": Bool,
  "content": Text,
  "name": Text,
  "createdAt": Int,
  "email": Text,
  "level": Nat,
  "parentId": Opt(Nat),
  "postId": Nat
});
const BlogPost = Record({
  "id": Nat,
  "categoryId": Nat,
  "title": Text,
  "content": Text,
  "displayOrder": Nat,
  "createdAt": Int,
  "slug": Text,
  "isActive": Bool,
  "author": Text,
  "summary": Text,
  "updatedAt": Int,
  "coverId": Opt(Text)
});
const CreditRequirement = Record({
  "id": Nat,
  "title": Text,
  "items": Vec(Text)
});
const FusoImageType$1 = Variant({
  "cabin": Null,
  "karoseri": Null,
  "chassis": Null
});
const FusoImage = Record({
  "id": Nat,
  "title": Text,
  "imageType": FusoImageType$1,
  "displayOrder": Nat,
  "description": Text,
  "productId": Nat,
  "mediaId": Opt(Text)
});
const FusoCategory$1 = Variant({
  "tractor_head": Null,
  "medium_duty": Null,
  "light_duty": Null
});
const FusoProduct = Record({
  "id": Nat,
  "subcategory": Text,
  "displayOrder": Nat,
  "name": Text,
  "createdAt": Int,
  "slug": Text,
  "description": Text,
  "mainImageId": Opt(Text),
  "isActive": Bool,
  "heroImageId": Opt(Text),
  "updatedAt": Int,
  "brochureId": Opt(Text),
  "category": FusoCategory$1,
  "priceChassisMin": Opt(Nat)
});
const FusoSpec = Record({
  "id": Nat,
  "displayOrder": Nat,
  "productId": Nat,
  "specValue": Text,
  "specKey": Text
});
const FusoSpecCell = Record({
  "id": Nat,
  "cellType": Text,
  "sortOrder": Nat,
  "isPrice": Bool,
  "cellContent": Text,
  "priceNote": Text,
  "rowId": Nat
});
const FusoSpecRow = Record({
  "id": Nat,
  "sortOrder": Nat,
  "groupId": Nat,
  "rowType": Text
});
const HomepageSlider = Record({
  "id": Nat,
  "title": Text,
  "displayOrder": Nat,
  "mediaId": Opt(Text),
  "subtitle": Text
});
const LeadSource$1 = Variant({
  "cta": Null,
  "simulasi": Null,
  "kontak": Null
});
const Lead = Record({
  "dp": Opt(Nat),
  "id": Nat,
  "otr": Opt(Nat),
  "tenor": Opt(Nat),
  "source": LeadSource$1,
  "name": Text,
  "createdAt": Int,
  "email": Text,
  "message": Opt(Text),
  "address": Text,
  "vehicleContext": Opt(Text),
  "vehicle": Text,
  "phone": Text
});
const FileType$1 = Variant({
  "pdf": Null,
  "video": Null,
  "image": Null
});
const MediaAsset = Record({
  "id": Nat,
  "createdAt": Int,
  "fileName": Text,
  "fileSize": Nat,
  "fileType": FileType$1,
  "fileUrl": Text
});
const MmksiFeatureImage = Record({
  "id": Nat,
  "title": Text,
  "displayOrder": Nat,
  "description": Text,
  "productId": Nat,
  "imageId": Opt(Text)
});
const MmksiFootnote = Record({
  "id": Nat,
  "displayOrder": Nat,
  "note": Text,
  "productId": Nat
});
const MmksiCategory$1 = Variant({
  "passenger": Null,
  "commercial": Null
});
const HeroType$1 = Variant({ "video": Null, "image": Null });
const MmksiProduct = Record({
  "id": Nat,
  "displayOrder": Nat,
  "name": Text,
  "createdAt": Int,
  "slug": Text,
  "heroType": HeroType$1,
  "description": Text,
  "isActive": Bool,
  "updatedAt": Int,
  "brochureId": Opt(Text),
  "category": MmksiCategory$1,
  "heroMediaId": Opt(Text),
  "titleImageId": Opt(Text)
});
const MmksiSpec = Record({
  "id": Nat,
  "displayOrder": Nat,
  "productId": Nat,
  "specValue": Text,
  "specKey": Text
});
const MmksiVariant = Record({
  "id": Nat,
  "isPremium": Bool,
  "displayOrder": Nat,
  "name": Text,
  "thumbnailId": Opt(Text),
  "productId": Nat,
  "price": Nat
});
const MmksiVariantColor = Record({
  "id": Nat,
  "colorName": Text,
  "swatchImageId": Opt(Text),
  "carImageId": Opt(Text),
  "variantId": Nat,
  "price": Nat
});
const Promo = Record({
  "id": Nat,
  "title": Text,
  "endDate": Int,
  "bannerId": Opt(Text),
  "displayOrder": Nat,
  "createdAt": Int,
  "slug": Text,
  "description": Text,
  "isActive": Bool,
  "updatedAt": Int,
  "startDate": Int
});
const VehicleSpecCell = Record({
  "id": Text,
  "value": Text,
  "createdAt": Int,
  "rowId": Text,
  "colspan": Nat,
  "columnId": Text
});
const VehicleSpecColumn = Record({
  "id": Text,
  "sortOrder": Nat,
  "headerId": Text,
  "name": Text,
  "createdAt": Int
});
const VehicleSpecRow = Record({
  "id": Text,
  "tabId": Text,
  "rowLabel": Text,
  "sortOrder": Nat,
  "createdAt": Int
});
const VehicleSpecTab = Record({
  "id": Text,
  "isDefaultOpen": Bool,
  "sortOrder": Nat,
  "headerId": Text,
  "name": Text,
  "createdAt": Int
});
const Testimonial = Record({
  "id": Nat,
  "content": Text,
  "purchaseDate": Text,
  "displayOrder": Nat,
  "city": Text,
  "name": Text,
  "createdAt": Int,
  "isActive": Bool,
  "vehicle": Text,
  "rating": Nat,
  "photoId": Opt(Text)
});
const UserRole$1 = Variant({
  "admin": Null,
  "super_admin": Null
});
const User = Record({
  "id": Nat,
  "createdAt": Int,
  "role": UserRole$1,
  "principalId": Text
});
const UserRole__1 = Variant({
  "admin": Null,
  "user": Null,
  "guest": Null
});
const FusoSpecGroup = Record({
  "id": Nat,
  "tabId": Nat,
  "isDefaultOpen": Bool,
  "sortOrder": Nat,
  "createdAt": Int,
  "updatedAt": Int,
  "groupIcon": Text,
  "groupLabel": Text
});
const FusoSpecTab = Record({
  "id": Nat,
  "sortOrder": Nat,
  "tabIcon": Text,
  "createdAt": Int,
  "updatedAt": Int,
  "tabLabel": Text,
  "vehicleId": Nat
});
const VehicleSpecHeader = Record({
  "id": Text,
  "title": Text,
  "createdAt": Int,
  "updatedAt": Int,
  "vehicleId": Text
});
const CreditSettings = Record({
  "insuranceRate": Float64,
  "adminFee": Nat,
  "provisionRate": Float64,
  "interestRate": Float64,
  "footnotes": Vec(Text)
});
const FusoSpecCellData = Record({
  "id": Nat,
  "cellType": Text,
  "sortOrder": Nat,
  "isPrice": Bool,
  "cellContent": Text,
  "priceNote": Text
});
const FusoSpecRowData = Record({
  "id": Nat,
  "sortOrder": Nat,
  "cells": Vec(FusoSpecCellData),
  "rowType": Text
});
const FusoSpecGroupData = Record({
  "id": Nat,
  "isDefaultOpen": Bool,
  "sortOrder": Nat,
  "rows": Vec(FusoSpecRowData),
  "groupIcon": Text,
  "groupLabel": Text
});
const FusoSpecTabData = Record({
  "id": Nat,
  "groups": Vec(FusoSpecGroupData),
  "sortOrder": Nat,
  "tabIcon": Text,
  "tabLabel": Text
});
const FusoSpecData = Record({
  "tabs": Vec(FusoSpecTabData),
  "vehicleId": Nat
});
const HeroSettings = Record({
  "fusoLightDutyHeroId": Opt(Text),
  "fusoTractorHeadHeroId": Opt(Text),
  "promoHeroImageUrl": Opt(Text),
  "fusoMediumDutyHeroId": Opt(Text),
  "heroVideoId": Opt(Text),
  "mmksiCatalogHeroId": Opt(Text),
  "fusoHeroId": Opt(Text)
});
const LogoType$1 = Variant({
  "main": Null,
  "navbarMmksi": Null,
  "navbarFuso": Null,
  "favicon": Null,
  "adminLogin": Null,
  "footer": Null
});
const SiteLogo = Record({
  "id": Nat,
  "logoType": LogoType$1,
  "mediaId": Opt(Text)
});
const SalesProfile = Record({
  "name": Text,
  "photoId": Opt(Text)
});
const SeoMeta = Record({
  "id": Nat,
  "metaDescription": Text,
  "ogImageId": Opt(Text),
  "metaKeywords": Text,
  "entityId": Nat,
  "metaTitle": Text,
  "canonicalUrl": Text,
  "entityType": Text
});
const SiteSettings = Record({
  "runningText": Text,
  "whatsapp": Text,
  "aboutTitle": Text,
  "email": Text,
  "siteName": Text,
  "workingHours": Text,
  "address": Text,
  "phone": Text,
  "footerAbout": Text,
  "aboutDescription": Text
});
const PageViewEntry = Record({
  "views": Nat,
  "page": Text
});
const TrendEntry = Record({ "date": Text, "count": Nat });
const VehicleSpecRowData = Record({
  "row": VehicleSpecRow,
  "cells": Vec(VehicleSpecCell)
});
const VehicleSpecTabData = Record({
  "tab": VehicleSpecTab,
  "rows": Vec(VehicleSpecRowData)
});
const VehicleSpecData = Record({
  "tabs": Vec(VehicleSpecTabData),
  "columns": Vec(VehicleSpecColumn),
  "header": VehicleSpecHeader
});
const VisitorStats = Record({
  "today": Nat,
  "total": Nat,
  "thisWeek": Nat,
  "thisYear": Nat,
  "thisMonth": Nat,
  "yesterday": Nat,
  "online": Nat
});
const CommentReport = Record({
  "id": Nat,
  "commentId": Nat,
  "createdAt": Int,
  "reason": Text
});
const MmksiAfterSaleImage = Record({
  "id": Nat,
  "slot": Nat,
  "productId": Nat,
  "imageId": Opt(Text)
});
const SocialPlatform$1 = Variant({
  "tiktok": Null,
  "twitter": Null,
  "instagram": Null,
  "facebook": Null,
  "youtube": Null
});
const SocialLink = Record({
  "id": Nat,
  "url": Text,
  "platform": SocialPlatform$1
});
const AnalyticsEventType$1 = Variant({
  "form_submit": Null,
  "whatsapp_click": Null
});
Service({
  "_immutableObjectStorageBlobsAreLive": Func(
    [Vec(Vec(Nat8))],
    [Vec(Bool)],
    ["query"]
  ),
  "_immutableObjectStorageBlobsToDelete": Func(
    [],
    [Vec(Vec(Nat8))],
    ["query"]
  ),
  "_immutableObjectStorageConfirmBlobDeletion": Func(
    [Vec(Vec(Nat8))],
    [],
    []
  ),
  "_immutableObjectStorageCreateCertificate": Func(
    [Text],
    [_ImmutableObjectStorageCreateCertificateResult],
    []
  ),
  "_immutableObjectStorageRefillCashier": Func(
    [Opt(_ImmutableObjectStorageRefillInformation)],
    [_ImmutableObjectStorageRefillResult],
    []
  ),
  "_immutableObjectStorageUpdateGatewayPrincipals": Func([], [], []),
  "_initializeAccessControl": Func([], [], []),
  "addBlogCategory": Func([Text, Text], [BlogCategory], []),
  "addBlogComment": Func(
    [Nat, Opt(Nat), Text, Text, Text],
    [BlogComment],
    []
  ),
  "addBlogPost": Func(
    [
      Text,
      Text,
      Nat,
      Text,
      Text,
      Text,
      Opt(Text),
      Bool,
      Nat
    ],
    [BlogPost],
    []
  ),
  "addCreditRequirement": Func(
    [Text, Vec(Text)],
    [CreditRequirement],
    []
  ),
  "addFusoImage": Func(
    [Nat, FusoImageType$1, Text, Text, Opt(Text), Nat],
    [FusoImage],
    []
  ),
  "addFusoProduct": Func(
    [
      Text,
      Text,
      FusoCategory$1,
      Text,
      Opt(Nat),
      Text,
      Opt(Text),
      Opt(Text),
      Opt(Text),
      Bool,
      Nat
    ],
    [FusoProduct],
    []
  ),
  "addFusoSpec": Func(
    [Nat, Text, Text, Nat],
    [FusoSpec],
    []
  ),
  "addFusoSpecCell": Func(
    [Nat, Text, Text, Bool, Text, Nat],
    [FusoSpecCell],
    []
  ),
  "addFusoSpecRow": Func([Nat, Text, Nat], [FusoSpecRow], []),
  "addHomepageSlider": Func(
    [Text, Text, Opt(Text), Nat],
    [HomepageSlider],
    []
  ),
  "addLead": Func(
    [
      Text,
      Text,
      Text,
      Text,
      Text,
      Opt(Nat),
      Opt(Nat),
      Opt(Nat),
      LeadSource$1,
      Opt(Text),
      Opt(Text)
    ],
    [Lead],
    []
  ),
  "addMediaAsset": Func(
    [Text, Text, FileType$1, Nat],
    [MediaAsset],
    []
  ),
  "addMmksiFeatureImage": Func(
    [Nat, Opt(Text), Text, Text, Nat],
    [MmksiFeatureImage],
    []
  ),
  "addMmksiFootnote": Func(
    [Nat, Text, Nat],
    [MmksiFootnote],
    []
  ),
  "addMmksiProduct": Func(
    [
      Text,
      Text,
      MmksiCategory$1,
      Text,
      HeroType$1,
      Opt(Text),
      Opt(Text),
      Opt(Text),
      Bool,
      Nat
    ],
    [MmksiProduct],
    []
  ),
  "addMmksiSpec": Func(
    [Nat, Text, Text, Nat],
    [MmksiSpec],
    []
  ),
  "addMmksiVariant": Func(
    [Nat, Text, Bool, Opt(Text), Nat, Nat],
    [MmksiVariant],
    []
  ),
  "addMmksiVariantColor": Func(
    [Nat, Text, Nat, Opt(Text), Opt(Text)],
    [MmksiVariantColor],
    []
  ),
  "addPromo": Func(
    [
      Text,
      Text,
      Opt(Text),
      Text,
      Int,
      Int,
      Bool,
      Nat
    ],
    [Promo],
    []
  ),
  "addSpecCell": Func(
    [Text, Text, Text, Nat],
    [Variant({ "ok": VehicleSpecCell, "err": Text })],
    []
  ),
  "addSpecColumn": Func(
    [Text, Text],
    [Variant({ "ok": VehicleSpecColumn, "err": Text })],
    []
  ),
  "addSpecRow": Func(
    [Text, Text],
    [Variant({ "ok": VehicleSpecRow, "err": Text })],
    []
  ),
  "addSpecTab": Func(
    [Text, Text, Bool],
    [Variant({ "ok": VehicleSpecTab, "err": Text })],
    []
  ),
  "addTestimonial": Func(
    [
      Text,
      Text,
      Text,
      Text,
      Nat,
      Text,
      Opt(Text),
      Bool,
      Nat
    ],
    [Testimonial],
    []
  ),
  "addUser": Func([Text, UserRole$1], [User], []),
  "approveComment": Func([Nat], [Bool], []),
  "assignCallerUserRole": Func([Principal$1, UserRole__1], [], []),
  "createFusoSpecGroup": Func(
    [Nat, Text, Text, Bool, Nat],
    [FusoSpecGroup],
    []
  ),
  "createFusoSpecTab": Func(
    [Nat, Text, Text, Nat],
    [FusoSpecTab],
    []
  ),
  "createSpecHeader": Func(
    [Text, Text],
    [Variant({ "ok": VehicleSpecHeader, "err": Text })],
    []
  ),
  "deleteBlogCategory": Func([Nat], [Bool], []),
  "deleteBlogPost": Func([Nat], [Bool], []),
  "deleteComment": Func([Nat], [Bool], []),
  "deleteCommentReport": Func([Nat], [Bool], []),
  "deleteCreditRequirement": Func([Nat], [Bool], []),
  "deleteFusoImage": Func([Nat], [Bool], []),
  "deleteFusoProduct": Func([Nat], [Bool], []),
  "deleteFusoSpec": Func([Nat], [Bool], []),
  "deleteFusoSpecCell": Func([Nat], [Bool], []),
  "deleteFusoSpecGroup": Func([Nat], [Bool], []),
  "deleteFusoSpecRow": Func([Nat], [Bool], []),
  "deleteFusoSpecTab": Func([Nat], [Bool], []),
  "deleteHomepageSlider": Func([Nat], [Bool], []),
  "deleteLead": Func([Nat], [Bool], []),
  "deleteMediaAsset": Func([Nat], [Bool], []),
  "deleteMmksiFeatureImage": Func([Nat], [Bool], []),
  "deleteMmksiFootnote": Func([Nat], [Bool], []),
  "deleteMmksiProduct": Func([Nat], [Bool], []),
  "deleteMmksiSpec": Func([Nat], [Bool], []),
  "deleteMmksiVariant": Func([Nat], [Bool], []),
  "deleteMmksiVariantColor": Func([Nat], [Bool], []),
  "deletePromo": Func([Nat], [Bool], []),
  "deleteSpecCell": Func(
    [Text],
    [Variant({ "ok": Null, "err": Text })],
    []
  ),
  "deleteSpecColumn": Func(
    [Text],
    [Variant({ "ok": Null, "err": Text })],
    []
  ),
  "deleteSpecHeader": Func(
    [Text],
    [Variant({ "ok": Null, "err": Text })],
    []
  ),
  "deleteSpecRow": Func(
    [Text],
    [Variant({ "ok": Null, "err": Text })],
    []
  ),
  "deleteSpecTab": Func(
    [Text],
    [Variant({ "ok": Null, "err": Text })],
    []
  ),
  "deleteTestimonial": Func([Nat], [Bool], []),
  "deleteUser": Func([Nat], [Bool], []),
  "duplicateSpecHeader": Func(
    [Text, Text],
    [Variant({ "ok": VehicleSpecHeader, "err": Text })],
    []
  ),
  "duplicateSpecTab": Func(
    [Text],
    [Variant({ "ok": VehicleSpecTab, "err": Text })],
    []
  ),
  "getBlogPost": Func([Nat], [Opt(BlogPost)], ["query"]),
  "getBlogPostBySlug": Func([Text], [Opt(BlogPost)], ["query"]),
  "getCallerPrincipal": Func([], [Text], ["query"]),
  "getCallerUserRole": Func([], [UserRole__1], ["query"]),
  "getCreditSettings": Func([], [CreditSettings], ["query"]),
  "getFusoProduct": Func([Nat], [Opt(FusoProduct)], ["query"]),
  "getFusoProductBySlug": Func(
    [Text],
    [Opt(FusoProduct)],
    ["query"]
  ),
  "getFusoSpecs": Func([Nat], [FusoSpecData], ["query"]),
  "getHeroSettings": Func([], [HeroSettings], ["query"]),
  "getLead": Func([Nat], [Opt(Lead)], ["query"]),
  "getLogo": Func([LogoType$1], [Opt(SiteLogo)], ["query"]),
  "getMediaAsset": Func([Nat], [Opt(MediaAsset)], ["query"]),
  "getMmksiProduct": Func([Nat], [Opt(MmksiProduct)], ["query"]),
  "getMmksiProductBySlug": Func(
    [Text],
    [Opt(MmksiProduct)],
    ["query"]
  ),
  "getMmksiVariant": Func([Nat], [Opt(MmksiVariant)], ["query"]),
  "getPromo": Func([Nat], [Opt(Promo)], ["query"]),
  "getPromoBySlug": Func([Text], [Opt(Promo)], ["query"]),
  "getSalesProfile": Func([], [SalesProfile], ["query"]),
  "getSeoMeta": Func([Text, Nat], [Opt(SeoMeta)], ["query"]),
  "getSiteSettings": Func([], [SiteSettings], ["query"]),
  "getTestimonial": Func([Nat], [Opt(Testimonial)], ["query"]),
  "getTopPages": Func([Nat], [Vec(PageViewEntry)], ["query"]),
  "getTrendData": Func([Nat], [Vec(TrendEntry)], ["query"]),
  "getUser": Func([Nat], [Opt(User)], ["query"]),
  "getVehicleSpecs": Func(
    [Text],
    [Variant({ "ok": VehicleSpecData, "err": Text })],
    ["query"]
  ),
  "getVisitorStats": Func([], [VisitorStats], ["query"]),
  "isCallerAdmin": Func([], [Bool], ["query"]),
  "likeComment": Func([Nat, Text], [Bool], []),
  "listAllComments": Func([], [Vec(BlogComment)], ["query"]),
  "listBlogCategories": Func([], [Vec(BlogCategory)], ["query"]),
  "listBlogPosts": Func([], [Vec(BlogPost)], ["query"]),
  "listBlogPostsByCategory": Func(
    [Nat],
    [Vec(BlogPost)],
    ["query"]
  ),
  "listCommentReports": Func([], [Vec(CommentReport)], ["query"]),
  "listCommentsByPost": Func([Nat], [Vec(BlogComment)], ["query"]),
  "listCreditRequirements": Func(
    [],
    [Vec(CreditRequirement)],
    ["query"]
  ),
  "listFusoImagesByProduct": Func(
    [Nat],
    [Vec(FusoImage)],
    ["query"]
  ),
  "listFusoProducts": Func([], [Vec(FusoProduct)], ["query"]),
  "listFusoProductsByCategory": Func(
    [FusoCategory$1],
    [Vec(FusoProduct)],
    ["query"]
  ),
  "listFusoSpecsByProduct": Func(
    [Nat],
    [Vec(FusoSpec)],
    ["query"]
  ),
  "listHomepageSliders": Func([], [Vec(HomepageSlider)], ["query"]),
  "listLeads": Func([], [Vec(Lead)], ["query"]),
  "listLogos": Func([], [Vec(SiteLogo)], ["query"]),
  "listMediaAssets": Func([], [Vec(MediaAsset)], ["query"]),
  "listMmksiAfterSaleImagesByProduct": Func(
    [Nat],
    [Vec(MmksiAfterSaleImage)],
    ["query"]
  ),
  "listMmksiColorsByVariant": Func(
    [Nat],
    [Vec(MmksiVariantColor)],
    ["query"]
  ),
  "listMmksiFeatureImagesByProduct": Func(
    [Nat],
    [Vec(MmksiFeatureImage)],
    ["query"]
  ),
  "listMmksiFootnotesByProduct": Func(
    [Nat],
    [Vec(MmksiFootnote)],
    ["query"]
  ),
  "listMmksiProducts": Func([], [Vec(MmksiProduct)], ["query"]),
  "listMmksiSpecsByProduct": Func(
    [Nat],
    [Vec(MmksiSpec)],
    ["query"]
  ),
  "listMmksiVariantsByProduct": Func(
    [Nat],
    [Vec(MmksiVariant)],
    ["query"]
  ),
  "listPromos": Func([], [Vec(Promo)], ["query"]),
  "listRepliesByComment": Func(
    [Nat],
    [Vec(BlogComment)],
    ["query"]
  ),
  "listSocialLinks": Func([], [Vec(SocialLink)], ["query"]),
  "listTestimonials": Func([], [Vec(Testimonial)], ["query"]),
  "listUsers": Func([], [Vec(User)], ["query"]),
  "reorderFusoProducts": Func([Vec(Nat)], [Bool], []),
  "reorderFusoSpecGroups": Func(
    [Nat, Vec(Nat)],
    [Bool],
    []
  ),
  "reorderFusoSpecRows": Func([Nat, Vec(Nat)], [Bool], []),
  "reorderFusoSpecTabs": Func([Nat, Vec(Nat)], [Bool], []),
  "reorderMmksiProducts": Func([Vec(Nat)], [Bool], []),
  "reorderPromos": Func([Vec(Nat)], [Bool], []),
  "reorderSpecColumns": Func(
    [Text, Vec(Text)],
    [Variant({ "ok": Null, "err": Text })],
    []
  ),
  "reorderSpecRows": Func(
    [Text, Vec(Text)],
    [Variant({ "ok": Null, "err": Text })],
    []
  ),
  "reorderSpecTabs": Func(
    [Text, Vec(Text)],
    [Variant({ "ok": Null, "err": Text })],
    []
  ),
  "reorderTestimonials": Func([Vec(Nat)], [Bool], []),
  "reportComment": Func([Nat, Text], [CommentReport], []),
  "resetVisitorStats": Func([], [], []),
  "setLogo": Func([LogoType$1, Opt(Text)], [SiteLogo], []),
  "setMmksiAfterSaleImage": Func(
    [Nat, Opt(Text), Nat],
    [MmksiAfterSaleImage],
    []
  ),
  "setSeoMeta": Func(
    [
      Text,
      Nat,
      Text,
      Text,
      Text,
      Opt(Text),
      Text
    ],
    [SeoMeta],
    []
  ),
  "setSocialLink": Func([SocialPlatform$1, Text], [SocialLink], []),
  "trackEvent": Func([AnalyticsEventType$1, Text], [], []),
  "trackVisitor": Func([Text], [], []),
  "unlikeComment": Func([Nat, Text], [Bool], []),
  "updateBlogPost": Func(
    [
      Nat,
      Text,
      Text,
      Nat,
      Text,
      Text,
      Text,
      Opt(Text),
      Bool,
      Nat
    ],
    [Opt(BlogPost)],
    []
  ),
  "updateCreditRequirement": Func(
    [Nat, Text, Vec(Text)],
    [Opt(CreditRequirement)],
    []
  ),
  "updateCreditSettings": Func(
    [Nat, Float64, Float64, Float64, Vec(Text)],
    [CreditSettings],
    []
  ),
  "updateFusoImage": Func(
    [Nat, FusoImageType$1, Text, Text, Opt(Text), Nat],
    [Opt(FusoImage)],
    []
  ),
  "updateFusoProduct": Func(
    [
      Nat,
      Text,
      Text,
      FusoCategory$1,
      Text,
      Opt(Nat),
      Text,
      Opt(Text),
      Opt(Text),
      Opt(Text),
      Bool,
      Nat
    ],
    [Opt(FusoProduct)],
    []
  ),
  "updateFusoSpecCell": Func(
    [Nat, Text, Bool, Text],
    [FusoSpecCell],
    []
  ),
  "updateFusoSpecGroup": Func(
    [Nat, Text, Text, Bool, Nat],
    [FusoSpecGroup],
    []
  ),
  "updateFusoSpecRow": Func([Nat, Nat], [FusoSpecRow], []),
  "updateFusoSpecTab": Func(
    [Nat, Text, Text, Nat],
    [FusoSpecTab],
    []
  ),
  "updateHeroSettings": Func([HeroSettings], [HeroSettings], []),
  "updateHomepageSlider": Func(
    [Nat, Text, Text, Opt(Text), Nat],
    [Opt(HomepageSlider)],
    []
  ),
  "updateMmksiProduct": Func(
    [
      Nat,
      Text,
      Text,
      MmksiCategory$1,
      Text,
      HeroType$1,
      Opt(Text),
      Opt(Text),
      Opt(Text),
      Bool,
      Nat
    ],
    [Opt(MmksiProduct)],
    []
  ),
  "updateMmksiVariant": Func(
    [Nat, Text, Bool, Opt(Text), Nat, Nat],
    [Opt(MmksiVariant)],
    []
  ),
  "updateMmksiVariantColor": Func(
    [Nat, Text, Nat, Opt(Text), Opt(Text)],
    [Opt(MmksiVariantColor)],
    []
  ),
  "updatePromo": Func(
    [
      Nat,
      Text,
      Text,
      Opt(Text),
      Text,
      Int,
      Int,
      Bool,
      Nat
    ],
    [Opt(Promo)],
    []
  ),
  "updateSalesProfile": Func(
    [Text, Opt(Text)],
    [SalesProfile],
    []
  ),
  "updateSiteSettings": Func([SiteSettings], [SiteSettings], []),
  "updateSpecCell": Func(
    [Text, Text, Nat],
    [Variant({ "ok": VehicleSpecCell, "err": Text })],
    []
  ),
  "updateSpecColumn": Func(
    [Text, Text, Nat],
    [Variant({ "ok": VehicleSpecColumn, "err": Text })],
    []
  ),
  "updateSpecHeader": Func(
    [Text, Text],
    [Variant({ "ok": VehicleSpecHeader, "err": Text })],
    []
  ),
  "updateSpecRow": Func(
    [Text, Text, Nat],
    [Variant({ "ok": VehicleSpecRow, "err": Text })],
    []
  ),
  "updateSpecTab": Func(
    [Text, Text, Nat, Bool],
    [Variant({ "ok": VehicleSpecTab, "err": Text })],
    []
  ),
  "updateTestimonial": Func(
    [
      Nat,
      Text,
      Text,
      Text,
      Text,
      Nat,
      Text,
      Opt(Text),
      Bool,
      Nat
    ],
    [Opt(Testimonial)],
    []
  ),
  "updateUser": Func([Nat, UserRole$1], [Opt(User)], [])
});
const idlFactory = ({ IDL: IDL2 }) => {
  const _ImmutableObjectStorageCreateCertificateResult2 = IDL2.Record({
    "method": IDL2.Text,
    "blob_hash": IDL2.Text
  });
  const _ImmutableObjectStorageRefillInformation2 = IDL2.Record({
    "proposed_top_up_amount": IDL2.Opt(IDL2.Nat)
  });
  const _ImmutableObjectStorageRefillResult2 = IDL2.Record({
    "success": IDL2.Opt(IDL2.Bool),
    "topped_up_amount": IDL2.Opt(IDL2.Nat)
  });
  const BlogCategory2 = IDL2.Record({
    "id": IDL2.Nat,
    "name": IDL2.Text,
    "slug": IDL2.Text
  });
  const BlogComment2 = IDL2.Record({
    "id": IDL2.Nat,
    "isApproved": IDL2.Bool,
    "likeCount": IDL2.Nat,
    "isDeleted": IDL2.Bool,
    "content": IDL2.Text,
    "name": IDL2.Text,
    "createdAt": IDL2.Int,
    "email": IDL2.Text,
    "level": IDL2.Nat,
    "parentId": IDL2.Opt(IDL2.Nat),
    "postId": IDL2.Nat
  });
  const BlogPost2 = IDL2.Record({
    "id": IDL2.Nat,
    "categoryId": IDL2.Nat,
    "title": IDL2.Text,
    "content": IDL2.Text,
    "displayOrder": IDL2.Nat,
    "createdAt": IDL2.Int,
    "slug": IDL2.Text,
    "isActive": IDL2.Bool,
    "author": IDL2.Text,
    "summary": IDL2.Text,
    "updatedAt": IDL2.Int,
    "coverId": IDL2.Opt(IDL2.Text)
  });
  const CreditRequirement2 = IDL2.Record({
    "id": IDL2.Nat,
    "title": IDL2.Text,
    "items": IDL2.Vec(IDL2.Text)
  });
  const FusoImageType2 = IDL2.Variant({
    "cabin": IDL2.Null,
    "karoseri": IDL2.Null,
    "chassis": IDL2.Null
  });
  const FusoImage2 = IDL2.Record({
    "id": IDL2.Nat,
    "title": IDL2.Text,
    "imageType": FusoImageType2,
    "displayOrder": IDL2.Nat,
    "description": IDL2.Text,
    "productId": IDL2.Nat,
    "mediaId": IDL2.Opt(IDL2.Text)
  });
  const FusoCategory2 = IDL2.Variant({
    "tractor_head": IDL2.Null,
    "medium_duty": IDL2.Null,
    "light_duty": IDL2.Null
  });
  const FusoProduct2 = IDL2.Record({
    "id": IDL2.Nat,
    "subcategory": IDL2.Text,
    "displayOrder": IDL2.Nat,
    "name": IDL2.Text,
    "createdAt": IDL2.Int,
    "slug": IDL2.Text,
    "description": IDL2.Text,
    "mainImageId": IDL2.Opt(IDL2.Text),
    "isActive": IDL2.Bool,
    "heroImageId": IDL2.Opt(IDL2.Text),
    "updatedAt": IDL2.Int,
    "brochureId": IDL2.Opt(IDL2.Text),
    "category": FusoCategory2,
    "priceChassisMin": IDL2.Opt(IDL2.Nat)
  });
  const FusoSpec2 = IDL2.Record({
    "id": IDL2.Nat,
    "displayOrder": IDL2.Nat,
    "productId": IDL2.Nat,
    "specValue": IDL2.Text,
    "specKey": IDL2.Text
  });
  const FusoSpecCell2 = IDL2.Record({
    "id": IDL2.Nat,
    "cellType": IDL2.Text,
    "sortOrder": IDL2.Nat,
    "isPrice": IDL2.Bool,
    "cellContent": IDL2.Text,
    "priceNote": IDL2.Text,
    "rowId": IDL2.Nat
  });
  const FusoSpecRow2 = IDL2.Record({
    "id": IDL2.Nat,
    "sortOrder": IDL2.Nat,
    "groupId": IDL2.Nat,
    "rowType": IDL2.Text
  });
  const HomepageSlider2 = IDL2.Record({
    "id": IDL2.Nat,
    "title": IDL2.Text,
    "displayOrder": IDL2.Nat,
    "mediaId": IDL2.Opt(IDL2.Text),
    "subtitle": IDL2.Text
  });
  const LeadSource2 = IDL2.Variant({
    "cta": IDL2.Null,
    "simulasi": IDL2.Null,
    "kontak": IDL2.Null
  });
  const Lead2 = IDL2.Record({
    "dp": IDL2.Opt(IDL2.Nat),
    "id": IDL2.Nat,
    "otr": IDL2.Opt(IDL2.Nat),
    "tenor": IDL2.Opt(IDL2.Nat),
    "source": LeadSource2,
    "name": IDL2.Text,
    "createdAt": IDL2.Int,
    "email": IDL2.Text,
    "message": IDL2.Opt(IDL2.Text),
    "address": IDL2.Text,
    "vehicleContext": IDL2.Opt(IDL2.Text),
    "vehicle": IDL2.Text,
    "phone": IDL2.Text
  });
  const FileType2 = IDL2.Variant({
    "pdf": IDL2.Null,
    "video": IDL2.Null,
    "image": IDL2.Null
  });
  const MediaAsset2 = IDL2.Record({
    "id": IDL2.Nat,
    "createdAt": IDL2.Int,
    "fileName": IDL2.Text,
    "fileSize": IDL2.Nat,
    "fileType": FileType2,
    "fileUrl": IDL2.Text
  });
  const MmksiFeatureImage2 = IDL2.Record({
    "id": IDL2.Nat,
    "title": IDL2.Text,
    "displayOrder": IDL2.Nat,
    "description": IDL2.Text,
    "productId": IDL2.Nat,
    "imageId": IDL2.Opt(IDL2.Text)
  });
  const MmksiFootnote2 = IDL2.Record({
    "id": IDL2.Nat,
    "displayOrder": IDL2.Nat,
    "note": IDL2.Text,
    "productId": IDL2.Nat
  });
  const MmksiCategory2 = IDL2.Variant({
    "passenger": IDL2.Null,
    "commercial": IDL2.Null
  });
  const HeroType2 = IDL2.Variant({ "video": IDL2.Null, "image": IDL2.Null });
  const MmksiProduct2 = IDL2.Record({
    "id": IDL2.Nat,
    "displayOrder": IDL2.Nat,
    "name": IDL2.Text,
    "createdAt": IDL2.Int,
    "slug": IDL2.Text,
    "heroType": HeroType2,
    "description": IDL2.Text,
    "isActive": IDL2.Bool,
    "updatedAt": IDL2.Int,
    "brochureId": IDL2.Opt(IDL2.Text),
    "category": MmksiCategory2,
    "heroMediaId": IDL2.Opt(IDL2.Text),
    "titleImageId": IDL2.Opt(IDL2.Text)
  });
  const MmksiSpec2 = IDL2.Record({
    "id": IDL2.Nat,
    "displayOrder": IDL2.Nat,
    "productId": IDL2.Nat,
    "specValue": IDL2.Text,
    "specKey": IDL2.Text
  });
  const MmksiVariant2 = IDL2.Record({
    "id": IDL2.Nat,
    "isPremium": IDL2.Bool,
    "displayOrder": IDL2.Nat,
    "name": IDL2.Text,
    "thumbnailId": IDL2.Opt(IDL2.Text),
    "productId": IDL2.Nat,
    "price": IDL2.Nat
  });
  const MmksiVariantColor2 = IDL2.Record({
    "id": IDL2.Nat,
    "colorName": IDL2.Text,
    "swatchImageId": IDL2.Opt(IDL2.Text),
    "carImageId": IDL2.Opt(IDL2.Text),
    "variantId": IDL2.Nat,
    "price": IDL2.Nat
  });
  const Promo2 = IDL2.Record({
    "id": IDL2.Nat,
    "title": IDL2.Text,
    "endDate": IDL2.Int,
    "bannerId": IDL2.Opt(IDL2.Text),
    "displayOrder": IDL2.Nat,
    "createdAt": IDL2.Int,
    "slug": IDL2.Text,
    "description": IDL2.Text,
    "isActive": IDL2.Bool,
    "updatedAt": IDL2.Int,
    "startDate": IDL2.Int
  });
  const VehicleSpecCell2 = IDL2.Record({
    "id": IDL2.Text,
    "value": IDL2.Text,
    "createdAt": IDL2.Int,
    "rowId": IDL2.Text,
    "colspan": IDL2.Nat,
    "columnId": IDL2.Text
  });
  const VehicleSpecColumn2 = IDL2.Record({
    "id": IDL2.Text,
    "sortOrder": IDL2.Nat,
    "headerId": IDL2.Text,
    "name": IDL2.Text,
    "createdAt": IDL2.Int
  });
  const VehicleSpecRow2 = IDL2.Record({
    "id": IDL2.Text,
    "tabId": IDL2.Text,
    "rowLabel": IDL2.Text,
    "sortOrder": IDL2.Nat,
    "createdAt": IDL2.Int
  });
  const VehicleSpecTab2 = IDL2.Record({
    "id": IDL2.Text,
    "isDefaultOpen": IDL2.Bool,
    "sortOrder": IDL2.Nat,
    "headerId": IDL2.Text,
    "name": IDL2.Text,
    "createdAt": IDL2.Int
  });
  const Testimonial2 = IDL2.Record({
    "id": IDL2.Nat,
    "content": IDL2.Text,
    "purchaseDate": IDL2.Text,
    "displayOrder": IDL2.Nat,
    "city": IDL2.Text,
    "name": IDL2.Text,
    "createdAt": IDL2.Int,
    "isActive": IDL2.Bool,
    "vehicle": IDL2.Text,
    "rating": IDL2.Nat,
    "photoId": IDL2.Opt(IDL2.Text)
  });
  const UserRole2 = IDL2.Variant({
    "admin": IDL2.Null,
    "super_admin": IDL2.Null
  });
  const User2 = IDL2.Record({
    "id": IDL2.Nat,
    "createdAt": IDL2.Int,
    "role": UserRole2,
    "principalId": IDL2.Text
  });
  const UserRole__12 = IDL2.Variant({
    "admin": IDL2.Null,
    "user": IDL2.Null,
    "guest": IDL2.Null
  });
  const FusoSpecGroup2 = IDL2.Record({
    "id": IDL2.Nat,
    "tabId": IDL2.Nat,
    "isDefaultOpen": IDL2.Bool,
    "sortOrder": IDL2.Nat,
    "createdAt": IDL2.Int,
    "updatedAt": IDL2.Int,
    "groupIcon": IDL2.Text,
    "groupLabel": IDL2.Text
  });
  const FusoSpecTab2 = IDL2.Record({
    "id": IDL2.Nat,
    "sortOrder": IDL2.Nat,
    "tabIcon": IDL2.Text,
    "createdAt": IDL2.Int,
    "updatedAt": IDL2.Int,
    "tabLabel": IDL2.Text,
    "vehicleId": IDL2.Nat
  });
  const VehicleSpecHeader2 = IDL2.Record({
    "id": IDL2.Text,
    "title": IDL2.Text,
    "createdAt": IDL2.Int,
    "updatedAt": IDL2.Int,
    "vehicleId": IDL2.Text
  });
  const CreditSettings2 = IDL2.Record({
    "insuranceRate": IDL2.Float64,
    "adminFee": IDL2.Nat,
    "provisionRate": IDL2.Float64,
    "interestRate": IDL2.Float64,
    "footnotes": IDL2.Vec(IDL2.Text)
  });
  const FusoSpecCellData2 = IDL2.Record({
    "id": IDL2.Nat,
    "cellType": IDL2.Text,
    "sortOrder": IDL2.Nat,
    "isPrice": IDL2.Bool,
    "cellContent": IDL2.Text,
    "priceNote": IDL2.Text
  });
  const FusoSpecRowData2 = IDL2.Record({
    "id": IDL2.Nat,
    "sortOrder": IDL2.Nat,
    "cells": IDL2.Vec(FusoSpecCellData2),
    "rowType": IDL2.Text
  });
  const FusoSpecGroupData2 = IDL2.Record({
    "id": IDL2.Nat,
    "isDefaultOpen": IDL2.Bool,
    "sortOrder": IDL2.Nat,
    "rows": IDL2.Vec(FusoSpecRowData2),
    "groupIcon": IDL2.Text,
    "groupLabel": IDL2.Text
  });
  const FusoSpecTabData2 = IDL2.Record({
    "id": IDL2.Nat,
    "groups": IDL2.Vec(FusoSpecGroupData2),
    "sortOrder": IDL2.Nat,
    "tabIcon": IDL2.Text,
    "tabLabel": IDL2.Text
  });
  const FusoSpecData2 = IDL2.Record({
    "tabs": IDL2.Vec(FusoSpecTabData2),
    "vehicleId": IDL2.Nat
  });
  const HeroSettings2 = IDL2.Record({
    "fusoLightDutyHeroId": IDL2.Opt(IDL2.Text),
    "fusoTractorHeadHeroId": IDL2.Opt(IDL2.Text),
    "promoHeroImageUrl": IDL2.Opt(IDL2.Text),
    "fusoMediumDutyHeroId": IDL2.Opt(IDL2.Text),
    "heroVideoId": IDL2.Opt(IDL2.Text),
    "mmksiCatalogHeroId": IDL2.Opt(IDL2.Text),
    "fusoHeroId": IDL2.Opt(IDL2.Text)
  });
  const LogoType2 = IDL2.Variant({
    "main": IDL2.Null,
    "navbarMmksi": IDL2.Null,
    "navbarFuso": IDL2.Null,
    "favicon": IDL2.Null,
    "adminLogin": IDL2.Null,
    "footer": IDL2.Null
  });
  const SiteLogo2 = IDL2.Record({
    "id": IDL2.Nat,
    "logoType": LogoType2,
    "mediaId": IDL2.Opt(IDL2.Text)
  });
  const SalesProfile2 = IDL2.Record({
    "name": IDL2.Text,
    "photoId": IDL2.Opt(IDL2.Text)
  });
  const SeoMeta2 = IDL2.Record({
    "id": IDL2.Nat,
    "metaDescription": IDL2.Text,
    "ogImageId": IDL2.Opt(IDL2.Text),
    "metaKeywords": IDL2.Text,
    "entityId": IDL2.Nat,
    "metaTitle": IDL2.Text,
    "canonicalUrl": IDL2.Text,
    "entityType": IDL2.Text
  });
  const SiteSettings2 = IDL2.Record({
    "runningText": IDL2.Text,
    "whatsapp": IDL2.Text,
    "aboutTitle": IDL2.Text,
    "email": IDL2.Text,
    "siteName": IDL2.Text,
    "workingHours": IDL2.Text,
    "address": IDL2.Text,
    "phone": IDL2.Text,
    "footerAbout": IDL2.Text,
    "aboutDescription": IDL2.Text
  });
  const PageViewEntry2 = IDL2.Record({ "views": IDL2.Nat, "page": IDL2.Text });
  const TrendEntry2 = IDL2.Record({ "date": IDL2.Text, "count": IDL2.Nat });
  const VehicleSpecRowData2 = IDL2.Record({
    "row": VehicleSpecRow2,
    "cells": IDL2.Vec(VehicleSpecCell2)
  });
  const VehicleSpecTabData2 = IDL2.Record({
    "tab": VehicleSpecTab2,
    "rows": IDL2.Vec(VehicleSpecRowData2)
  });
  const VehicleSpecData2 = IDL2.Record({
    "tabs": IDL2.Vec(VehicleSpecTabData2),
    "columns": IDL2.Vec(VehicleSpecColumn2),
    "header": VehicleSpecHeader2
  });
  const VisitorStats2 = IDL2.Record({
    "today": IDL2.Nat,
    "total": IDL2.Nat,
    "thisWeek": IDL2.Nat,
    "thisYear": IDL2.Nat,
    "thisMonth": IDL2.Nat,
    "yesterday": IDL2.Nat,
    "online": IDL2.Nat
  });
  const CommentReport2 = IDL2.Record({
    "id": IDL2.Nat,
    "commentId": IDL2.Nat,
    "createdAt": IDL2.Int,
    "reason": IDL2.Text
  });
  const MmksiAfterSaleImage2 = IDL2.Record({
    "id": IDL2.Nat,
    "slot": IDL2.Nat,
    "productId": IDL2.Nat,
    "imageId": IDL2.Opt(IDL2.Text)
  });
  const SocialPlatform2 = IDL2.Variant({
    "tiktok": IDL2.Null,
    "twitter": IDL2.Null,
    "instagram": IDL2.Null,
    "facebook": IDL2.Null,
    "youtube": IDL2.Null
  });
  const SocialLink2 = IDL2.Record({
    "id": IDL2.Nat,
    "url": IDL2.Text,
    "platform": SocialPlatform2
  });
  const AnalyticsEventType2 = IDL2.Variant({
    "form_submit": IDL2.Null,
    "whatsapp_click": IDL2.Null
  });
  return IDL2.Service({
    "_immutableObjectStorageBlobsAreLive": IDL2.Func(
      [IDL2.Vec(IDL2.Vec(IDL2.Nat8))],
      [IDL2.Vec(IDL2.Bool)],
      ["query"]
    ),
    "_immutableObjectStorageBlobsToDelete": IDL2.Func(
      [],
      [IDL2.Vec(IDL2.Vec(IDL2.Nat8))],
      ["query"]
    ),
    "_immutableObjectStorageConfirmBlobDeletion": IDL2.Func(
      [IDL2.Vec(IDL2.Vec(IDL2.Nat8))],
      [],
      []
    ),
    "_immutableObjectStorageCreateCertificate": IDL2.Func(
      [IDL2.Text],
      [_ImmutableObjectStorageCreateCertificateResult2],
      []
    ),
    "_immutableObjectStorageRefillCashier": IDL2.Func(
      [IDL2.Opt(_ImmutableObjectStorageRefillInformation2)],
      [_ImmutableObjectStorageRefillResult2],
      []
    ),
    "_immutableObjectStorageUpdateGatewayPrincipals": IDL2.Func([], [], []),
    "_initializeAccessControl": IDL2.Func([], [], []),
    "addBlogCategory": IDL2.Func([IDL2.Text, IDL2.Text], [BlogCategory2], []),
    "addBlogComment": IDL2.Func(
      [IDL2.Nat, IDL2.Opt(IDL2.Nat), IDL2.Text, IDL2.Text, IDL2.Text],
      [BlogComment2],
      []
    ),
    "addBlogPost": IDL2.Func(
      [
        IDL2.Text,
        IDL2.Text,
        IDL2.Nat,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Opt(IDL2.Text),
        IDL2.Bool,
        IDL2.Nat
      ],
      [BlogPost2],
      []
    ),
    "addCreditRequirement": IDL2.Func(
      [IDL2.Text, IDL2.Vec(IDL2.Text)],
      [CreditRequirement2],
      []
    ),
    "addFusoImage": IDL2.Func(
      [
        IDL2.Nat,
        FusoImageType2,
        IDL2.Text,
        IDL2.Text,
        IDL2.Opt(IDL2.Text),
        IDL2.Nat
      ],
      [FusoImage2],
      []
    ),
    "addFusoProduct": IDL2.Func(
      [
        IDL2.Text,
        IDL2.Text,
        FusoCategory2,
        IDL2.Text,
        IDL2.Opt(IDL2.Nat),
        IDL2.Text,
        IDL2.Opt(IDL2.Text),
        IDL2.Opt(IDL2.Text),
        IDL2.Opt(IDL2.Text),
        IDL2.Bool,
        IDL2.Nat
      ],
      [FusoProduct2],
      []
    ),
    "addFusoSpec": IDL2.Func(
      [IDL2.Nat, IDL2.Text, IDL2.Text, IDL2.Nat],
      [FusoSpec2],
      []
    ),
    "addFusoSpecCell": IDL2.Func(
      [IDL2.Nat, IDL2.Text, IDL2.Text, IDL2.Bool, IDL2.Text, IDL2.Nat],
      [FusoSpecCell2],
      []
    ),
    "addFusoSpecRow": IDL2.Func(
      [IDL2.Nat, IDL2.Text, IDL2.Nat],
      [FusoSpecRow2],
      []
    ),
    "addHomepageSlider": IDL2.Func(
      [IDL2.Text, IDL2.Text, IDL2.Opt(IDL2.Text), IDL2.Nat],
      [HomepageSlider2],
      []
    ),
    "addLead": IDL2.Func(
      [
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Opt(IDL2.Nat),
        IDL2.Opt(IDL2.Nat),
        IDL2.Opt(IDL2.Nat),
        LeadSource2,
        IDL2.Opt(IDL2.Text),
        IDL2.Opt(IDL2.Text)
      ],
      [Lead2],
      []
    ),
    "addMediaAsset": IDL2.Func(
      [IDL2.Text, IDL2.Text, FileType2, IDL2.Nat],
      [MediaAsset2],
      []
    ),
    "addMmksiFeatureImage": IDL2.Func(
      [IDL2.Nat, IDL2.Opt(IDL2.Text), IDL2.Text, IDL2.Text, IDL2.Nat],
      [MmksiFeatureImage2],
      []
    ),
    "addMmksiFootnote": IDL2.Func(
      [IDL2.Nat, IDL2.Text, IDL2.Nat],
      [MmksiFootnote2],
      []
    ),
    "addMmksiProduct": IDL2.Func(
      [
        IDL2.Text,
        IDL2.Text,
        MmksiCategory2,
        IDL2.Text,
        HeroType2,
        IDL2.Opt(IDL2.Text),
        IDL2.Opt(IDL2.Text),
        IDL2.Opt(IDL2.Text),
        IDL2.Bool,
        IDL2.Nat
      ],
      [MmksiProduct2],
      []
    ),
    "addMmksiSpec": IDL2.Func(
      [IDL2.Nat, IDL2.Text, IDL2.Text, IDL2.Nat],
      [MmksiSpec2],
      []
    ),
    "addMmksiVariant": IDL2.Func(
      [IDL2.Nat, IDL2.Text, IDL2.Bool, IDL2.Opt(IDL2.Text), IDL2.Nat, IDL2.Nat],
      [MmksiVariant2],
      []
    ),
    "addMmksiVariantColor": IDL2.Func(
      [IDL2.Nat, IDL2.Text, IDL2.Nat, IDL2.Opt(IDL2.Text), IDL2.Opt(IDL2.Text)],
      [MmksiVariantColor2],
      []
    ),
    "addPromo": IDL2.Func(
      [
        IDL2.Text,
        IDL2.Text,
        IDL2.Opt(IDL2.Text),
        IDL2.Text,
        IDL2.Int,
        IDL2.Int,
        IDL2.Bool,
        IDL2.Nat
      ],
      [Promo2],
      []
    ),
    "addSpecCell": IDL2.Func(
      [IDL2.Text, IDL2.Text, IDL2.Text, IDL2.Nat],
      [IDL2.Variant({ "ok": VehicleSpecCell2, "err": IDL2.Text })],
      []
    ),
    "addSpecColumn": IDL2.Func(
      [IDL2.Text, IDL2.Text],
      [IDL2.Variant({ "ok": VehicleSpecColumn2, "err": IDL2.Text })],
      []
    ),
    "addSpecRow": IDL2.Func(
      [IDL2.Text, IDL2.Text],
      [IDL2.Variant({ "ok": VehicleSpecRow2, "err": IDL2.Text })],
      []
    ),
    "addSpecTab": IDL2.Func(
      [IDL2.Text, IDL2.Text, IDL2.Bool],
      [IDL2.Variant({ "ok": VehicleSpecTab2, "err": IDL2.Text })],
      []
    ),
    "addTestimonial": IDL2.Func(
      [
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Nat,
        IDL2.Text,
        IDL2.Opt(IDL2.Text),
        IDL2.Bool,
        IDL2.Nat
      ],
      [Testimonial2],
      []
    ),
    "addUser": IDL2.Func([IDL2.Text, UserRole2], [User2], []),
    "approveComment": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "assignCallerUserRole": IDL2.Func([IDL2.Principal, UserRole__12], [], []),
    "createFusoSpecGroup": IDL2.Func(
      [IDL2.Nat, IDL2.Text, IDL2.Text, IDL2.Bool, IDL2.Nat],
      [FusoSpecGroup2],
      []
    ),
    "createFusoSpecTab": IDL2.Func(
      [IDL2.Nat, IDL2.Text, IDL2.Text, IDL2.Nat],
      [FusoSpecTab2],
      []
    ),
    "createSpecHeader": IDL2.Func(
      [IDL2.Text, IDL2.Text],
      [IDL2.Variant({ "ok": VehicleSpecHeader2, "err": IDL2.Text })],
      []
    ),
    "deleteBlogCategory": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteBlogPost": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteComment": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteCommentReport": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteCreditRequirement": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteFusoImage": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteFusoProduct": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteFusoSpec": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteFusoSpecCell": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteFusoSpecGroup": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteFusoSpecRow": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteFusoSpecTab": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteHomepageSlider": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteLead": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteMediaAsset": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteMmksiFeatureImage": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteMmksiFootnote": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteMmksiProduct": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteMmksiSpec": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteMmksiVariant": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteMmksiVariantColor": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deletePromo": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteSpecCell": IDL2.Func(
      [IDL2.Text],
      [IDL2.Variant({ "ok": IDL2.Null, "err": IDL2.Text })],
      []
    ),
    "deleteSpecColumn": IDL2.Func(
      [IDL2.Text],
      [IDL2.Variant({ "ok": IDL2.Null, "err": IDL2.Text })],
      []
    ),
    "deleteSpecHeader": IDL2.Func(
      [IDL2.Text],
      [IDL2.Variant({ "ok": IDL2.Null, "err": IDL2.Text })],
      []
    ),
    "deleteSpecRow": IDL2.Func(
      [IDL2.Text],
      [IDL2.Variant({ "ok": IDL2.Null, "err": IDL2.Text })],
      []
    ),
    "deleteSpecTab": IDL2.Func(
      [IDL2.Text],
      [IDL2.Variant({ "ok": IDL2.Null, "err": IDL2.Text })],
      []
    ),
    "deleteTestimonial": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteUser": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "duplicateSpecHeader": IDL2.Func(
      [IDL2.Text, IDL2.Text],
      [IDL2.Variant({ "ok": VehicleSpecHeader2, "err": IDL2.Text })],
      []
    ),
    "duplicateSpecTab": IDL2.Func(
      [IDL2.Text],
      [IDL2.Variant({ "ok": VehicleSpecTab2, "err": IDL2.Text })],
      []
    ),
    "getBlogPost": IDL2.Func([IDL2.Nat], [IDL2.Opt(BlogPost2)], ["query"]),
    "getBlogPostBySlug": IDL2.Func([IDL2.Text], [IDL2.Opt(BlogPost2)], ["query"]),
    "getCallerPrincipal": IDL2.Func([], [IDL2.Text], ["query"]),
    "getCallerUserRole": IDL2.Func([], [UserRole__12], ["query"]),
    "getCreditSettings": IDL2.Func([], [CreditSettings2], ["query"]),
    "getFusoProduct": IDL2.Func([IDL2.Nat], [IDL2.Opt(FusoProduct2)], ["query"]),
    "getFusoProductBySlug": IDL2.Func(
      [IDL2.Text],
      [IDL2.Opt(FusoProduct2)],
      ["query"]
    ),
    "getFusoSpecs": IDL2.Func([IDL2.Nat], [FusoSpecData2], ["query"]),
    "getHeroSettings": IDL2.Func([], [HeroSettings2], ["query"]),
    "getLead": IDL2.Func([IDL2.Nat], [IDL2.Opt(Lead2)], ["query"]),
    "getLogo": IDL2.Func([LogoType2], [IDL2.Opt(SiteLogo2)], ["query"]),
    "getMediaAsset": IDL2.Func([IDL2.Nat], [IDL2.Opt(MediaAsset2)], ["query"]),
    "getMmksiProduct": IDL2.Func([IDL2.Nat], [IDL2.Opt(MmksiProduct2)], ["query"]),
    "getMmksiProductBySlug": IDL2.Func(
      [IDL2.Text],
      [IDL2.Opt(MmksiProduct2)],
      ["query"]
    ),
    "getMmksiVariant": IDL2.Func([IDL2.Nat], [IDL2.Opt(MmksiVariant2)], ["query"]),
    "getPromo": IDL2.Func([IDL2.Nat], [IDL2.Opt(Promo2)], ["query"]),
    "getPromoBySlug": IDL2.Func([IDL2.Text], [IDL2.Opt(Promo2)], ["query"]),
    "getSalesProfile": IDL2.Func([], [SalesProfile2], ["query"]),
    "getSeoMeta": IDL2.Func([IDL2.Text, IDL2.Nat], [IDL2.Opt(SeoMeta2)], ["query"]),
    "getSiteSettings": IDL2.Func([], [SiteSettings2], ["query"]),
    "getTestimonial": IDL2.Func([IDL2.Nat], [IDL2.Opt(Testimonial2)], ["query"]),
    "getTopPages": IDL2.Func([IDL2.Nat], [IDL2.Vec(PageViewEntry2)], ["query"]),
    "getTrendData": IDL2.Func([IDL2.Nat], [IDL2.Vec(TrendEntry2)], ["query"]),
    "getUser": IDL2.Func([IDL2.Nat], [IDL2.Opt(User2)], ["query"]),
    "getVehicleSpecs": IDL2.Func(
      [IDL2.Text],
      [IDL2.Variant({ "ok": VehicleSpecData2, "err": IDL2.Text })],
      ["query"]
    ),
    "getVisitorStats": IDL2.Func([], [VisitorStats2], ["query"]),
    "isCallerAdmin": IDL2.Func([], [IDL2.Bool], ["query"]),
    "likeComment": IDL2.Func([IDL2.Nat, IDL2.Text], [IDL2.Bool], []),
    "listAllComments": IDL2.Func([], [IDL2.Vec(BlogComment2)], ["query"]),
    "listBlogCategories": IDL2.Func([], [IDL2.Vec(BlogCategory2)], ["query"]),
    "listBlogPosts": IDL2.Func([], [IDL2.Vec(BlogPost2)], ["query"]),
    "listBlogPostsByCategory": IDL2.Func(
      [IDL2.Nat],
      [IDL2.Vec(BlogPost2)],
      ["query"]
    ),
    "listCommentReports": IDL2.Func([], [IDL2.Vec(CommentReport2)], ["query"]),
    "listCommentsByPost": IDL2.Func(
      [IDL2.Nat],
      [IDL2.Vec(BlogComment2)],
      ["query"]
    ),
    "listCreditRequirements": IDL2.Func(
      [],
      [IDL2.Vec(CreditRequirement2)],
      ["query"]
    ),
    "listFusoImagesByProduct": IDL2.Func(
      [IDL2.Nat],
      [IDL2.Vec(FusoImage2)],
      ["query"]
    ),
    "listFusoProducts": IDL2.Func([], [IDL2.Vec(FusoProduct2)], ["query"]),
    "listFusoProductsByCategory": IDL2.Func(
      [FusoCategory2],
      [IDL2.Vec(FusoProduct2)],
      ["query"]
    ),
    "listFusoSpecsByProduct": IDL2.Func(
      [IDL2.Nat],
      [IDL2.Vec(FusoSpec2)],
      ["query"]
    ),
    "listHomepageSliders": IDL2.Func([], [IDL2.Vec(HomepageSlider2)], ["query"]),
    "listLeads": IDL2.Func([], [IDL2.Vec(Lead2)], ["query"]),
    "listLogos": IDL2.Func([], [IDL2.Vec(SiteLogo2)], ["query"]),
    "listMediaAssets": IDL2.Func([], [IDL2.Vec(MediaAsset2)], ["query"]),
    "listMmksiAfterSaleImagesByProduct": IDL2.Func(
      [IDL2.Nat],
      [IDL2.Vec(MmksiAfterSaleImage2)],
      ["query"]
    ),
    "listMmksiColorsByVariant": IDL2.Func(
      [IDL2.Nat],
      [IDL2.Vec(MmksiVariantColor2)],
      ["query"]
    ),
    "listMmksiFeatureImagesByProduct": IDL2.Func(
      [IDL2.Nat],
      [IDL2.Vec(MmksiFeatureImage2)],
      ["query"]
    ),
    "listMmksiFootnotesByProduct": IDL2.Func(
      [IDL2.Nat],
      [IDL2.Vec(MmksiFootnote2)],
      ["query"]
    ),
    "listMmksiProducts": IDL2.Func([], [IDL2.Vec(MmksiProduct2)], ["query"]),
    "listMmksiSpecsByProduct": IDL2.Func(
      [IDL2.Nat],
      [IDL2.Vec(MmksiSpec2)],
      ["query"]
    ),
    "listMmksiVariantsByProduct": IDL2.Func(
      [IDL2.Nat],
      [IDL2.Vec(MmksiVariant2)],
      ["query"]
    ),
    "listPromos": IDL2.Func([], [IDL2.Vec(Promo2)], ["query"]),
    "listRepliesByComment": IDL2.Func(
      [IDL2.Nat],
      [IDL2.Vec(BlogComment2)],
      ["query"]
    ),
    "listSocialLinks": IDL2.Func([], [IDL2.Vec(SocialLink2)], ["query"]),
    "listTestimonials": IDL2.Func([], [IDL2.Vec(Testimonial2)], ["query"]),
    "listUsers": IDL2.Func([], [IDL2.Vec(User2)], ["query"]),
    "reorderFusoProducts": IDL2.Func([IDL2.Vec(IDL2.Nat)], [IDL2.Bool], []),
    "reorderFusoSpecGroups": IDL2.Func(
      [IDL2.Nat, IDL2.Vec(IDL2.Nat)],
      [IDL2.Bool],
      []
    ),
    "reorderFusoSpecRows": IDL2.Func(
      [IDL2.Nat, IDL2.Vec(IDL2.Nat)],
      [IDL2.Bool],
      []
    ),
    "reorderFusoSpecTabs": IDL2.Func(
      [IDL2.Nat, IDL2.Vec(IDL2.Nat)],
      [IDL2.Bool],
      []
    ),
    "reorderMmksiProducts": IDL2.Func([IDL2.Vec(IDL2.Nat)], [IDL2.Bool], []),
    "reorderPromos": IDL2.Func([IDL2.Vec(IDL2.Nat)], [IDL2.Bool], []),
    "reorderSpecColumns": IDL2.Func(
      [IDL2.Text, IDL2.Vec(IDL2.Text)],
      [IDL2.Variant({ "ok": IDL2.Null, "err": IDL2.Text })],
      []
    ),
    "reorderSpecRows": IDL2.Func(
      [IDL2.Text, IDL2.Vec(IDL2.Text)],
      [IDL2.Variant({ "ok": IDL2.Null, "err": IDL2.Text })],
      []
    ),
    "reorderSpecTabs": IDL2.Func(
      [IDL2.Text, IDL2.Vec(IDL2.Text)],
      [IDL2.Variant({ "ok": IDL2.Null, "err": IDL2.Text })],
      []
    ),
    "reorderTestimonials": IDL2.Func([IDL2.Vec(IDL2.Nat)], [IDL2.Bool], []),
    "reportComment": IDL2.Func([IDL2.Nat, IDL2.Text], [CommentReport2], []),
    "resetVisitorStats": IDL2.Func([], [], []),
    "setLogo": IDL2.Func([LogoType2, IDL2.Opt(IDL2.Text)], [SiteLogo2], []),
    "setMmksiAfterSaleImage": IDL2.Func(
      [IDL2.Nat, IDL2.Opt(IDL2.Text), IDL2.Nat],
      [MmksiAfterSaleImage2],
      []
    ),
    "setSeoMeta": IDL2.Func(
      [
        IDL2.Text,
        IDL2.Nat,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Opt(IDL2.Text),
        IDL2.Text
      ],
      [SeoMeta2],
      []
    ),
    "setSocialLink": IDL2.Func([SocialPlatform2, IDL2.Text], [SocialLink2], []),
    "trackEvent": IDL2.Func([AnalyticsEventType2, IDL2.Text], [], []),
    "trackVisitor": IDL2.Func([IDL2.Text], [], []),
    "unlikeComment": IDL2.Func([IDL2.Nat, IDL2.Text], [IDL2.Bool], []),
    "updateBlogPost": IDL2.Func(
      [
        IDL2.Nat,
        IDL2.Text,
        IDL2.Text,
        IDL2.Nat,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Opt(IDL2.Text),
        IDL2.Bool,
        IDL2.Nat
      ],
      [IDL2.Opt(BlogPost2)],
      []
    ),
    "updateCreditRequirement": IDL2.Func(
      [IDL2.Nat, IDL2.Text, IDL2.Vec(IDL2.Text)],
      [IDL2.Opt(CreditRequirement2)],
      []
    ),
    "updateCreditSettings": IDL2.Func(
      [IDL2.Nat, IDL2.Float64, IDL2.Float64, IDL2.Float64, IDL2.Vec(IDL2.Text)],
      [CreditSettings2],
      []
    ),
    "updateFusoImage": IDL2.Func(
      [
        IDL2.Nat,
        FusoImageType2,
        IDL2.Text,
        IDL2.Text,
        IDL2.Opt(IDL2.Text),
        IDL2.Nat
      ],
      [IDL2.Opt(FusoImage2)],
      []
    ),
    "updateFusoProduct": IDL2.Func(
      [
        IDL2.Nat,
        IDL2.Text,
        IDL2.Text,
        FusoCategory2,
        IDL2.Text,
        IDL2.Opt(IDL2.Nat),
        IDL2.Text,
        IDL2.Opt(IDL2.Text),
        IDL2.Opt(IDL2.Text),
        IDL2.Opt(IDL2.Text),
        IDL2.Bool,
        IDL2.Nat
      ],
      [IDL2.Opt(FusoProduct2)],
      []
    ),
    "updateFusoSpecCell": IDL2.Func(
      [IDL2.Nat, IDL2.Text, IDL2.Bool, IDL2.Text],
      [FusoSpecCell2],
      []
    ),
    "updateFusoSpecGroup": IDL2.Func(
      [IDL2.Nat, IDL2.Text, IDL2.Text, IDL2.Bool, IDL2.Nat],
      [FusoSpecGroup2],
      []
    ),
    "updateFusoSpecRow": IDL2.Func([IDL2.Nat, IDL2.Nat], [FusoSpecRow2], []),
    "updateFusoSpecTab": IDL2.Func(
      [IDL2.Nat, IDL2.Text, IDL2.Text, IDL2.Nat],
      [FusoSpecTab2],
      []
    ),
    "updateHeroSettings": IDL2.Func([HeroSettings2], [HeroSettings2], []),
    "updateHomepageSlider": IDL2.Func(
      [IDL2.Nat, IDL2.Text, IDL2.Text, IDL2.Opt(IDL2.Text), IDL2.Nat],
      [IDL2.Opt(HomepageSlider2)],
      []
    ),
    "updateMmksiProduct": IDL2.Func(
      [
        IDL2.Nat,
        IDL2.Text,
        IDL2.Text,
        MmksiCategory2,
        IDL2.Text,
        HeroType2,
        IDL2.Opt(IDL2.Text),
        IDL2.Opt(IDL2.Text),
        IDL2.Opt(IDL2.Text),
        IDL2.Bool,
        IDL2.Nat
      ],
      [IDL2.Opt(MmksiProduct2)],
      []
    ),
    "updateMmksiVariant": IDL2.Func(
      [IDL2.Nat, IDL2.Text, IDL2.Bool, IDL2.Opt(IDL2.Text), IDL2.Nat, IDL2.Nat],
      [IDL2.Opt(MmksiVariant2)],
      []
    ),
    "updateMmksiVariantColor": IDL2.Func(
      [IDL2.Nat, IDL2.Text, IDL2.Nat, IDL2.Opt(IDL2.Text), IDL2.Opt(IDL2.Text)],
      [IDL2.Opt(MmksiVariantColor2)],
      []
    ),
    "updatePromo": IDL2.Func(
      [
        IDL2.Nat,
        IDL2.Text,
        IDL2.Text,
        IDL2.Opt(IDL2.Text),
        IDL2.Text,
        IDL2.Int,
        IDL2.Int,
        IDL2.Bool,
        IDL2.Nat
      ],
      [IDL2.Opt(Promo2)],
      []
    ),
    "updateSalesProfile": IDL2.Func(
      [IDL2.Text, IDL2.Opt(IDL2.Text)],
      [SalesProfile2],
      []
    ),
    "updateSiteSettings": IDL2.Func([SiteSettings2], [SiteSettings2], []),
    "updateSpecCell": IDL2.Func(
      [IDL2.Text, IDL2.Text, IDL2.Nat],
      [IDL2.Variant({ "ok": VehicleSpecCell2, "err": IDL2.Text })],
      []
    ),
    "updateSpecColumn": IDL2.Func(
      [IDL2.Text, IDL2.Text, IDL2.Nat],
      [IDL2.Variant({ "ok": VehicleSpecColumn2, "err": IDL2.Text })],
      []
    ),
    "updateSpecHeader": IDL2.Func(
      [IDL2.Text, IDL2.Text],
      [IDL2.Variant({ "ok": VehicleSpecHeader2, "err": IDL2.Text })],
      []
    ),
    "updateSpecRow": IDL2.Func(
      [IDL2.Text, IDL2.Text, IDL2.Nat],
      [IDL2.Variant({ "ok": VehicleSpecRow2, "err": IDL2.Text })],
      []
    ),
    "updateSpecTab": IDL2.Func(
      [IDL2.Text, IDL2.Text, IDL2.Nat, IDL2.Bool],
      [IDL2.Variant({ "ok": VehicleSpecTab2, "err": IDL2.Text })],
      []
    ),
    "updateTestimonial": IDL2.Func(
      [
        IDL2.Nat,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Nat,
        IDL2.Text,
        IDL2.Opt(IDL2.Text),
        IDL2.Bool,
        IDL2.Nat
      ],
      [IDL2.Opt(Testimonial2)],
      []
    ),
    "updateUser": IDL2.Func([IDL2.Nat, UserRole2], [IDL2.Opt(User2)], [])
  });
};
function candid_some(value) {
  return [
    value
  ];
}
function candid_none() {
  return [];
}
function record_opt_to_undefined(arg) {
  return arg == null ? void 0 : arg;
}
class ExternalBlob {
  constructor(directURL, blob) {
    __publicField(this, "_blob");
    __publicField(this, "directURL");
    __publicField(this, "onProgress");
    if (blob) {
      this._blob = blob;
    }
    this.directURL = directURL;
  }
  static fromURL(url) {
    return new ExternalBlob(url, null);
  }
  static fromBytes(blob) {
    const url = URL.createObjectURL(new Blob([
      new Uint8Array(blob)
    ], {
      type: "application/octet-stream"
    }));
    return new ExternalBlob(url, blob);
  }
  async getBytes() {
    if (this._blob) {
      return this._blob;
    }
    const response = await fetch(this.directURL);
    const blob = await response.blob();
    this._blob = new Uint8Array(await blob.arrayBuffer());
    return this._blob;
  }
  getDirectURL() {
    return this.directURL;
  }
  withUploadProgress(onProgress) {
    this.onProgress = onProgress;
    return this;
  }
}
var AnalyticsEventType = /* @__PURE__ */ ((AnalyticsEventType2) => {
  AnalyticsEventType2["form_submit"] = "form_submit";
  AnalyticsEventType2["whatsapp_click"] = "whatsapp_click";
  return AnalyticsEventType2;
})(AnalyticsEventType || {});
var FileType = /* @__PURE__ */ ((FileType2) => {
  FileType2["pdf"] = "pdf";
  FileType2["video"] = "video";
  FileType2["image"] = "image";
  return FileType2;
})(FileType || {});
var FusoCategory = /* @__PURE__ */ ((FusoCategory2) => {
  FusoCategory2["tractor_head"] = "tractor_head";
  FusoCategory2["medium_duty"] = "medium_duty";
  FusoCategory2["light_duty"] = "light_duty";
  return FusoCategory2;
})(FusoCategory || {});
var FusoImageType = /* @__PURE__ */ ((FusoImageType2) => {
  FusoImageType2["cabin"] = "cabin";
  FusoImageType2["karoseri"] = "karoseri";
  FusoImageType2["chassis"] = "chassis";
  return FusoImageType2;
})(FusoImageType || {});
var HeroType = /* @__PURE__ */ ((HeroType2) => {
  HeroType2["video"] = "video";
  HeroType2["image"] = "image";
  return HeroType2;
})(HeroType || {});
var LeadSource = /* @__PURE__ */ ((LeadSource2) => {
  LeadSource2["cta"] = "cta";
  LeadSource2["simulasi"] = "simulasi";
  LeadSource2["kontak"] = "kontak";
  return LeadSource2;
})(LeadSource || {});
var LogoType = /* @__PURE__ */ ((LogoType2) => {
  LogoType2["main"] = "main";
  LogoType2["navbarMmksi"] = "navbarMmksi";
  LogoType2["navbarFuso"] = "navbarFuso";
  LogoType2["favicon"] = "favicon";
  LogoType2["adminLogin"] = "adminLogin";
  LogoType2["footer"] = "footer";
  return LogoType2;
})(LogoType || {});
var MmksiCategory = /* @__PURE__ */ ((MmksiCategory2) => {
  MmksiCategory2["passenger"] = "passenger";
  MmksiCategory2["commercial"] = "commercial";
  return MmksiCategory2;
})(MmksiCategory || {});
var SocialPlatform = /* @__PURE__ */ ((SocialPlatform2) => {
  SocialPlatform2["tiktok"] = "tiktok";
  SocialPlatform2["twitter"] = "twitter";
  SocialPlatform2["instagram"] = "instagram";
  SocialPlatform2["facebook"] = "facebook";
  SocialPlatform2["youtube"] = "youtube";
  return SocialPlatform2;
})(SocialPlatform || {});
var UserRole = /* @__PURE__ */ ((UserRole2) => {
  UserRole2["admin"] = "admin";
  UserRole2["super_admin"] = "super_admin";
  return UserRole2;
})(UserRole || {});
class Backend {
  constructor(actor, _uploadFile, _downloadFile, processError) {
    this.actor = actor;
    this._uploadFile = _uploadFile;
    this._downloadFile = _downloadFile;
    this.processError = processError;
  }
  async _immutableObjectStorageBlobsAreLive(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor._immutableObjectStorageBlobsAreLive(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor._immutableObjectStorageBlobsAreLive(arg0);
      return result;
    }
  }
  async _immutableObjectStorageBlobsToDelete() {
    if (this.processError) {
      try {
        const result = await this.actor._immutableObjectStorageBlobsToDelete();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor._immutableObjectStorageBlobsToDelete();
      return result;
    }
  }
  async _immutableObjectStorageConfirmBlobDeletion(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor._immutableObjectStorageConfirmBlobDeletion(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor._immutableObjectStorageConfirmBlobDeletion(arg0);
      return result;
    }
  }
  async _immutableObjectStorageCreateCertificate(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor._immutableObjectStorageCreateCertificate(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor._immutableObjectStorageCreateCertificate(arg0);
      return result;
    }
  }
  async _immutableObjectStorageRefillCashier(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor._immutableObjectStorageRefillCashier(to_candid_opt_n1(this._uploadFile, this._downloadFile, arg0));
        return from_candid__ImmutableObjectStorageRefillResult_n4(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor._immutableObjectStorageRefillCashier(to_candid_opt_n1(this._uploadFile, this._downloadFile, arg0));
      return from_candid__ImmutableObjectStorageRefillResult_n4(this._uploadFile, this._downloadFile, result);
    }
  }
  async _immutableObjectStorageUpdateGatewayPrincipals() {
    if (this.processError) {
      try {
        const result = await this.actor._immutableObjectStorageUpdateGatewayPrincipals();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor._immutableObjectStorageUpdateGatewayPrincipals();
      return result;
    }
  }
  async _initializeAccessControl() {
    if (this.processError) {
      try {
        const result = await this.actor._initializeAccessControl();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor._initializeAccessControl();
      return result;
    }
  }
  async addBlogCategory(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.addBlogCategory(arg0, arg1);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addBlogCategory(arg0, arg1);
      return result;
    }
  }
  async addBlogComment(arg0, arg1, arg2, arg3, arg4) {
    if (this.processError) {
      try {
        const result = await this.actor.addBlogComment(arg0, to_candid_opt_n8(this._uploadFile, this._downloadFile, arg1), arg2, arg3, arg4);
        return from_candid_BlogComment_n9(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addBlogComment(arg0, to_candid_opt_n8(this._uploadFile, this._downloadFile, arg1), arg2, arg3, arg4);
      return from_candid_BlogComment_n9(this._uploadFile, this._downloadFile, result);
    }
  }
  async addBlogPost(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8) {
    if (this.processError) {
      try {
        const result = await this.actor.addBlogPost(arg0, arg1, arg2, arg3, arg4, arg5, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg6), arg7, arg8);
        return from_candid_BlogPost_n12(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addBlogPost(arg0, arg1, arg2, arg3, arg4, arg5, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg6), arg7, arg8);
      return from_candid_BlogPost_n12(this._uploadFile, this._downloadFile, result);
    }
  }
  async addCreditRequirement(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.addCreditRequirement(arg0, arg1);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addCreditRequirement(arg0, arg1);
      return result;
    }
  }
  async addFusoImage(arg0, arg1, arg2, arg3, arg4, arg5) {
    if (this.processError) {
      try {
        const result = await this.actor.addFusoImage(arg0, to_candid_FusoImageType_n15(this._uploadFile, this._downloadFile, arg1), arg2, arg3, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg4), arg5);
        return from_candid_FusoImage_n17(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addFusoImage(arg0, to_candid_FusoImageType_n15(this._uploadFile, this._downloadFile, arg1), arg2, arg3, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg4), arg5);
      return from_candid_FusoImage_n17(this._uploadFile, this._downloadFile, result);
    }
  }
  async addFusoProduct(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10) {
    if (this.processError) {
      try {
        const result = await this.actor.addFusoProduct(arg0, arg1, to_candid_FusoCategory_n21(this._uploadFile, this._downloadFile, arg2), arg3, to_candid_opt_n8(this._uploadFile, this._downloadFile, arg4), arg5, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg6), to_candid_opt_n11(this._uploadFile, this._downloadFile, arg7), to_candid_opt_n11(this._uploadFile, this._downloadFile, arg8), arg9, arg10);
        return from_candid_FusoProduct_n23(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addFusoProduct(arg0, arg1, to_candid_FusoCategory_n21(this._uploadFile, this._downloadFile, arg2), arg3, to_candid_opt_n8(this._uploadFile, this._downloadFile, arg4), arg5, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg6), to_candid_opt_n11(this._uploadFile, this._downloadFile, arg7), to_candid_opt_n11(this._uploadFile, this._downloadFile, arg8), arg9, arg10);
      return from_candid_FusoProduct_n23(this._uploadFile, this._downloadFile, result);
    }
  }
  async addFusoSpec(arg0, arg1, arg2, arg3) {
    if (this.processError) {
      try {
        const result = await this.actor.addFusoSpec(arg0, arg1, arg2, arg3);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addFusoSpec(arg0, arg1, arg2, arg3);
      return result;
    }
  }
  async addFusoSpecCell(arg0, arg1, arg2, arg3, arg4, arg5) {
    if (this.processError) {
      try {
        const result = await this.actor.addFusoSpecCell(arg0, arg1, arg2, arg3, arg4, arg5);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addFusoSpecCell(arg0, arg1, arg2, arg3, arg4, arg5);
      return result;
    }
  }
  async addFusoSpecRow(arg0, arg1, arg2) {
    if (this.processError) {
      try {
        const result = await this.actor.addFusoSpecRow(arg0, arg1, arg2);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addFusoSpecRow(arg0, arg1, arg2);
      return result;
    }
  }
  async addHomepageSlider(arg0, arg1, arg2, arg3) {
    if (this.processError) {
      try {
        const result = await this.actor.addHomepageSlider(arg0, arg1, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg2), arg3);
        return from_candid_HomepageSlider_n27(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addHomepageSlider(arg0, arg1, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg2), arg3);
      return from_candid_HomepageSlider_n27(this._uploadFile, this._downloadFile, result);
    }
  }
  async addLead(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10) {
    if (this.processError) {
      try {
        const result = await this.actor.addLead(arg0, arg1, arg2, arg3, arg4, to_candid_opt_n8(this._uploadFile, this._downloadFile, arg5), to_candid_opt_n8(this._uploadFile, this._downloadFile, arg6), to_candid_opt_n8(this._uploadFile, this._downloadFile, arg7), to_candid_LeadSource_n29(this._uploadFile, this._downloadFile, arg8), to_candid_opt_n11(this._uploadFile, this._downloadFile, arg9), to_candid_opt_n11(this._uploadFile, this._downloadFile, arg10));
        return from_candid_Lead_n31(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addLead(arg0, arg1, arg2, arg3, arg4, to_candid_opt_n8(this._uploadFile, this._downloadFile, arg5), to_candid_opt_n8(this._uploadFile, this._downloadFile, arg6), to_candid_opt_n8(this._uploadFile, this._downloadFile, arg7), to_candid_LeadSource_n29(this._uploadFile, this._downloadFile, arg8), to_candid_opt_n11(this._uploadFile, this._downloadFile, arg9), to_candid_opt_n11(this._uploadFile, this._downloadFile, arg10));
      return from_candid_Lead_n31(this._uploadFile, this._downloadFile, result);
    }
  }
  async addMediaAsset(arg0, arg1, arg2, arg3) {
    if (this.processError) {
      try {
        const result = await this.actor.addMediaAsset(arg0, arg1, to_candid_FileType_n35(this._uploadFile, this._downloadFile, arg2), arg3);
        return from_candid_MediaAsset_n37(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addMediaAsset(arg0, arg1, to_candid_FileType_n35(this._uploadFile, this._downloadFile, arg2), arg3);
      return from_candid_MediaAsset_n37(this._uploadFile, this._downloadFile, result);
    }
  }
  async addMmksiFeatureImage(arg0, arg1, arg2, arg3, arg4) {
    if (this.processError) {
      try {
        const result = await this.actor.addMmksiFeatureImage(arg0, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg1), arg2, arg3, arg4);
        return from_candid_MmksiFeatureImage_n41(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addMmksiFeatureImage(arg0, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg1), arg2, arg3, arg4);
      return from_candid_MmksiFeatureImage_n41(this._uploadFile, this._downloadFile, result);
    }
  }
  async addMmksiFootnote(arg0, arg1, arg2) {
    if (this.processError) {
      try {
        const result = await this.actor.addMmksiFootnote(arg0, arg1, arg2);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addMmksiFootnote(arg0, arg1, arg2);
      return result;
    }
  }
  async addMmksiProduct(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9) {
    if (this.processError) {
      try {
        const result = await this.actor.addMmksiProduct(arg0, arg1, to_candid_MmksiCategory_n43(this._uploadFile, this._downloadFile, arg2), arg3, to_candid_HeroType_n45(this._uploadFile, this._downloadFile, arg4), to_candid_opt_n11(this._uploadFile, this._downloadFile, arg5), to_candid_opt_n11(this._uploadFile, this._downloadFile, arg6), to_candid_opt_n11(this._uploadFile, this._downloadFile, arg7), arg8, arg9);
        return from_candid_MmksiProduct_n47(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addMmksiProduct(arg0, arg1, to_candid_MmksiCategory_n43(this._uploadFile, this._downloadFile, arg2), arg3, to_candid_HeroType_n45(this._uploadFile, this._downloadFile, arg4), to_candid_opt_n11(this._uploadFile, this._downloadFile, arg5), to_candid_opt_n11(this._uploadFile, this._downloadFile, arg6), to_candid_opt_n11(this._uploadFile, this._downloadFile, arg7), arg8, arg9);
      return from_candid_MmksiProduct_n47(this._uploadFile, this._downloadFile, result);
    }
  }
  async addMmksiSpec(arg0, arg1, arg2, arg3) {
    if (this.processError) {
      try {
        const result = await this.actor.addMmksiSpec(arg0, arg1, arg2, arg3);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addMmksiSpec(arg0, arg1, arg2, arg3);
      return result;
    }
  }
  async addMmksiVariant(arg0, arg1, arg2, arg3, arg4, arg5) {
    if (this.processError) {
      try {
        const result = await this.actor.addMmksiVariant(arg0, arg1, arg2, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg3), arg4, arg5);
        return from_candid_MmksiVariant_n53(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addMmksiVariant(arg0, arg1, arg2, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg3), arg4, arg5);
      return from_candid_MmksiVariant_n53(this._uploadFile, this._downloadFile, result);
    }
  }
  async addMmksiVariantColor(arg0, arg1, arg2, arg3, arg4) {
    if (this.processError) {
      try {
        const result = await this.actor.addMmksiVariantColor(arg0, arg1, arg2, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg3), to_candid_opt_n11(this._uploadFile, this._downloadFile, arg4));
        return from_candid_MmksiVariantColor_n55(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addMmksiVariantColor(arg0, arg1, arg2, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg3), to_candid_opt_n11(this._uploadFile, this._downloadFile, arg4));
      return from_candid_MmksiVariantColor_n55(this._uploadFile, this._downloadFile, result);
    }
  }
  async addPromo(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
    if (this.processError) {
      try {
        const result = await this.actor.addPromo(arg0, arg1, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg2), arg3, arg4, arg5, arg6, arg7);
        return from_candid_Promo_n57(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addPromo(arg0, arg1, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg2), arg3, arg4, arg5, arg6, arg7);
      return from_candid_Promo_n57(this._uploadFile, this._downloadFile, result);
    }
  }
  async addSpecCell(arg0, arg1, arg2, arg3) {
    if (this.processError) {
      try {
        const result = await this.actor.addSpecCell(arg0, arg1, arg2, arg3);
        return from_candid_variant_n59(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addSpecCell(arg0, arg1, arg2, arg3);
      return from_candid_variant_n59(this._uploadFile, this._downloadFile, result);
    }
  }
  async addSpecColumn(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.addSpecColumn(arg0, arg1);
        return from_candid_variant_n60(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addSpecColumn(arg0, arg1);
      return from_candid_variant_n60(this._uploadFile, this._downloadFile, result);
    }
  }
  async addSpecRow(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.addSpecRow(arg0, arg1);
        return from_candid_variant_n61(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addSpecRow(arg0, arg1);
      return from_candid_variant_n61(this._uploadFile, this._downloadFile, result);
    }
  }
  async addSpecTab(arg0, arg1, arg2) {
    if (this.processError) {
      try {
        const result = await this.actor.addSpecTab(arg0, arg1, arg2);
        return from_candid_variant_n62(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addSpecTab(arg0, arg1, arg2);
      return from_candid_variant_n62(this._uploadFile, this._downloadFile, result);
    }
  }
  async addTestimonial(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8) {
    if (this.processError) {
      try {
        const result = await this.actor.addTestimonial(arg0, arg1, arg2, arg3, arg4, arg5, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg6), arg7, arg8);
        return from_candid_Testimonial_n63(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addTestimonial(arg0, arg1, arg2, arg3, arg4, arg5, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg6), arg7, arg8);
      return from_candid_Testimonial_n63(this._uploadFile, this._downloadFile, result);
    }
  }
  async addUser(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.addUser(arg0, to_candid_UserRole_n65(this._uploadFile, this._downloadFile, arg1));
        return from_candid_User_n67(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addUser(arg0, to_candid_UserRole_n65(this._uploadFile, this._downloadFile, arg1));
      return from_candid_User_n67(this._uploadFile, this._downloadFile, result);
    }
  }
  async approveComment(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.approveComment(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.approveComment(arg0);
      return result;
    }
  }
  async assignCallerUserRole(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.assignCallerUserRole(arg0, to_candid_UserRole__1_n71(this._uploadFile, this._downloadFile, arg1));
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.assignCallerUserRole(arg0, to_candid_UserRole__1_n71(this._uploadFile, this._downloadFile, arg1));
      return result;
    }
  }
  async createFusoSpecGroup(arg0, arg1, arg2, arg3, arg4) {
    if (this.processError) {
      try {
        const result = await this.actor.createFusoSpecGroup(arg0, arg1, arg2, arg3, arg4);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.createFusoSpecGroup(arg0, arg1, arg2, arg3, arg4);
      return result;
    }
  }
  async createFusoSpecTab(arg0, arg1, arg2, arg3) {
    if (this.processError) {
      try {
        const result = await this.actor.createFusoSpecTab(arg0, arg1, arg2, arg3);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.createFusoSpecTab(arg0, arg1, arg2, arg3);
      return result;
    }
  }
  async createSpecHeader(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.createSpecHeader(arg0, arg1);
        return from_candid_variant_n73(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.createSpecHeader(arg0, arg1);
      return from_candid_variant_n73(this._uploadFile, this._downloadFile, result);
    }
  }
  async deleteBlogCategory(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteBlogCategory(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteBlogCategory(arg0);
      return result;
    }
  }
  async deleteBlogPost(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteBlogPost(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteBlogPost(arg0);
      return result;
    }
  }
  async deleteComment(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteComment(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteComment(arg0);
      return result;
    }
  }
  async deleteCommentReport(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteCommentReport(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteCommentReport(arg0);
      return result;
    }
  }
  async deleteCreditRequirement(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteCreditRequirement(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteCreditRequirement(arg0);
      return result;
    }
  }
  async deleteFusoImage(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteFusoImage(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteFusoImage(arg0);
      return result;
    }
  }
  async deleteFusoProduct(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteFusoProduct(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteFusoProduct(arg0);
      return result;
    }
  }
  async deleteFusoSpec(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteFusoSpec(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteFusoSpec(arg0);
      return result;
    }
  }
  async deleteFusoSpecCell(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteFusoSpecCell(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteFusoSpecCell(arg0);
      return result;
    }
  }
  async deleteFusoSpecGroup(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteFusoSpecGroup(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteFusoSpecGroup(arg0);
      return result;
    }
  }
  async deleteFusoSpecRow(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteFusoSpecRow(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteFusoSpecRow(arg0);
      return result;
    }
  }
  async deleteFusoSpecTab(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteFusoSpecTab(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteFusoSpecTab(arg0);
      return result;
    }
  }
  async deleteHomepageSlider(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteHomepageSlider(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteHomepageSlider(arg0);
      return result;
    }
  }
  async deleteLead(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteLead(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteLead(arg0);
      return result;
    }
  }
  async deleteMediaAsset(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteMediaAsset(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteMediaAsset(arg0);
      return result;
    }
  }
  async deleteMmksiFeatureImage(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteMmksiFeatureImage(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteMmksiFeatureImage(arg0);
      return result;
    }
  }
  async deleteMmksiFootnote(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteMmksiFootnote(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteMmksiFootnote(arg0);
      return result;
    }
  }
  async deleteMmksiProduct(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteMmksiProduct(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteMmksiProduct(arg0);
      return result;
    }
  }
  async deleteMmksiSpec(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteMmksiSpec(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteMmksiSpec(arg0);
      return result;
    }
  }
  async deleteMmksiVariant(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteMmksiVariant(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteMmksiVariant(arg0);
      return result;
    }
  }
  async deleteMmksiVariantColor(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteMmksiVariantColor(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteMmksiVariantColor(arg0);
      return result;
    }
  }
  async deletePromo(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deletePromo(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deletePromo(arg0);
      return result;
    }
  }
  async deleteSpecCell(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteSpecCell(arg0);
        return from_candid_variant_n74(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteSpecCell(arg0);
      return from_candid_variant_n74(this._uploadFile, this._downloadFile, result);
    }
  }
  async deleteSpecColumn(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteSpecColumn(arg0);
        return from_candid_variant_n74(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteSpecColumn(arg0);
      return from_candid_variant_n74(this._uploadFile, this._downloadFile, result);
    }
  }
  async deleteSpecHeader(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteSpecHeader(arg0);
        return from_candid_variant_n74(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteSpecHeader(arg0);
      return from_candid_variant_n74(this._uploadFile, this._downloadFile, result);
    }
  }
  async deleteSpecRow(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteSpecRow(arg0);
        return from_candid_variant_n74(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteSpecRow(arg0);
      return from_candid_variant_n74(this._uploadFile, this._downloadFile, result);
    }
  }
  async deleteSpecTab(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteSpecTab(arg0);
        return from_candid_variant_n74(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteSpecTab(arg0);
      return from_candid_variant_n74(this._uploadFile, this._downloadFile, result);
    }
  }
  async deleteTestimonial(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteTestimonial(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteTestimonial(arg0);
      return result;
    }
  }
  async deleteUser(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteUser(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteUser(arg0);
      return result;
    }
  }
  async duplicateSpecHeader(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.duplicateSpecHeader(arg0, arg1);
        return from_candid_variant_n73(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.duplicateSpecHeader(arg0, arg1);
      return from_candid_variant_n73(this._uploadFile, this._downloadFile, result);
    }
  }
  async duplicateSpecTab(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.duplicateSpecTab(arg0);
        return from_candid_variant_n62(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.duplicateSpecTab(arg0);
      return from_candid_variant_n62(this._uploadFile, this._downloadFile, result);
    }
  }
  async getBlogPost(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getBlogPost(arg0);
        return from_candid_opt_n75(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getBlogPost(arg0);
      return from_candid_opt_n75(this._uploadFile, this._downloadFile, result);
    }
  }
  async getBlogPostBySlug(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getBlogPostBySlug(arg0);
        return from_candid_opt_n75(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getBlogPostBySlug(arg0);
      return from_candid_opt_n75(this._uploadFile, this._downloadFile, result);
    }
  }
  async getCallerPrincipal() {
    if (this.processError) {
      try {
        const result = await this.actor.getCallerPrincipal();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getCallerPrincipal();
      return result;
    }
  }
  async getCallerUserRole() {
    if (this.processError) {
      try {
        const result = await this.actor.getCallerUserRole();
        return from_candid_UserRole__1_n76(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getCallerUserRole();
      return from_candid_UserRole__1_n76(this._uploadFile, this._downloadFile, result);
    }
  }
  async getCreditSettings() {
    if (this.processError) {
      try {
        const result = await this.actor.getCreditSettings();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getCreditSettings();
      return result;
    }
  }
  async getFusoProduct(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getFusoProduct(arg0);
        return from_candid_opt_n78(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getFusoProduct(arg0);
      return from_candid_opt_n78(this._uploadFile, this._downloadFile, result);
    }
  }
  async getFusoProductBySlug(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getFusoProductBySlug(arg0);
        return from_candid_opt_n78(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getFusoProductBySlug(arg0);
      return from_candid_opt_n78(this._uploadFile, this._downloadFile, result);
    }
  }
  async getFusoSpecs(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getFusoSpecs(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getFusoSpecs(arg0);
      return result;
    }
  }
  async getHeroSettings() {
    if (this.processError) {
      try {
        const result = await this.actor.getHeroSettings();
        return from_candid_HeroSettings_n79(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getHeroSettings();
      return from_candid_HeroSettings_n79(this._uploadFile, this._downloadFile, result);
    }
  }
  async getLead(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getLead(arg0);
        return from_candid_opt_n81(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getLead(arg0);
      return from_candid_opt_n81(this._uploadFile, this._downloadFile, result);
    }
  }
  async getLogo(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getLogo(to_candid_LogoType_n82(this._uploadFile, this._downloadFile, arg0));
        return from_candid_opt_n84(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getLogo(to_candid_LogoType_n82(this._uploadFile, this._downloadFile, arg0));
      return from_candid_opt_n84(this._uploadFile, this._downloadFile, result);
    }
  }
  async getMediaAsset(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getMediaAsset(arg0);
        return from_candid_opt_n89(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getMediaAsset(arg0);
      return from_candid_opt_n89(this._uploadFile, this._downloadFile, result);
    }
  }
  async getMmksiProduct(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getMmksiProduct(arg0);
        return from_candid_opt_n90(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getMmksiProduct(arg0);
      return from_candid_opt_n90(this._uploadFile, this._downloadFile, result);
    }
  }
  async getMmksiProductBySlug(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getMmksiProductBySlug(arg0);
        return from_candid_opt_n90(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getMmksiProductBySlug(arg0);
      return from_candid_opt_n90(this._uploadFile, this._downloadFile, result);
    }
  }
  async getMmksiVariant(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getMmksiVariant(arg0);
        return from_candid_opt_n91(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getMmksiVariant(arg0);
      return from_candid_opt_n91(this._uploadFile, this._downloadFile, result);
    }
  }
  async getPromo(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getPromo(arg0);
        return from_candid_opt_n92(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getPromo(arg0);
      return from_candid_opt_n92(this._uploadFile, this._downloadFile, result);
    }
  }
  async getPromoBySlug(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getPromoBySlug(arg0);
        return from_candid_opt_n92(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getPromoBySlug(arg0);
      return from_candid_opt_n92(this._uploadFile, this._downloadFile, result);
    }
  }
  async getSalesProfile() {
    if (this.processError) {
      try {
        const result = await this.actor.getSalesProfile();
        return from_candid_SalesProfile_n93(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getSalesProfile();
      return from_candid_SalesProfile_n93(this._uploadFile, this._downloadFile, result);
    }
  }
  async getSeoMeta(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.getSeoMeta(arg0, arg1);
        return from_candid_opt_n95(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getSeoMeta(arg0, arg1);
      return from_candid_opt_n95(this._uploadFile, this._downloadFile, result);
    }
  }
  async getSiteSettings() {
    if (this.processError) {
      try {
        const result = await this.actor.getSiteSettings();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getSiteSettings();
      return result;
    }
  }
  async getTestimonial(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getTestimonial(arg0);
        return from_candid_opt_n98(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getTestimonial(arg0);
      return from_candid_opt_n98(this._uploadFile, this._downloadFile, result);
    }
  }
  async getTopPages(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getTopPages(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getTopPages(arg0);
      return result;
    }
  }
  async getTrendData(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getTrendData(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getTrendData(arg0);
      return result;
    }
  }
  async getUser(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getUser(arg0);
        return from_candid_opt_n99(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getUser(arg0);
      return from_candid_opt_n99(this._uploadFile, this._downloadFile, result);
    }
  }
  async getVehicleSpecs(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getVehicleSpecs(arg0);
        return from_candid_variant_n100(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getVehicleSpecs(arg0);
      return from_candid_variant_n100(this._uploadFile, this._downloadFile, result);
    }
  }
  async getVisitorStats() {
    if (this.processError) {
      try {
        const result = await this.actor.getVisitorStats();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getVisitorStats();
      return result;
    }
  }
  async isCallerAdmin() {
    if (this.processError) {
      try {
        const result = await this.actor.isCallerAdmin();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.isCallerAdmin();
      return result;
    }
  }
  async likeComment(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.likeComment(arg0, arg1);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.likeComment(arg0, arg1);
      return result;
    }
  }
  async listAllComments() {
    if (this.processError) {
      try {
        const result = await this.actor.listAllComments();
        return from_candid_vec_n101(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listAllComments();
      return from_candid_vec_n101(this._uploadFile, this._downloadFile, result);
    }
  }
  async listBlogCategories() {
    if (this.processError) {
      try {
        const result = await this.actor.listBlogCategories();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listBlogCategories();
      return result;
    }
  }
  async listBlogPosts() {
    if (this.processError) {
      try {
        const result = await this.actor.listBlogPosts();
        return from_candid_vec_n102(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listBlogPosts();
      return from_candid_vec_n102(this._uploadFile, this._downloadFile, result);
    }
  }
  async listBlogPostsByCategory(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.listBlogPostsByCategory(arg0);
        return from_candid_vec_n102(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listBlogPostsByCategory(arg0);
      return from_candid_vec_n102(this._uploadFile, this._downloadFile, result);
    }
  }
  async listCommentReports() {
    if (this.processError) {
      try {
        const result = await this.actor.listCommentReports();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listCommentReports();
      return result;
    }
  }
  async listCommentsByPost(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.listCommentsByPost(arg0);
        return from_candid_vec_n101(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listCommentsByPost(arg0);
      return from_candid_vec_n101(this._uploadFile, this._downloadFile, result);
    }
  }
  async listCreditRequirements() {
    if (this.processError) {
      try {
        const result = await this.actor.listCreditRequirements();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listCreditRequirements();
      return result;
    }
  }
  async listFusoImagesByProduct(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.listFusoImagesByProduct(arg0);
        return from_candid_vec_n103(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listFusoImagesByProduct(arg0);
      return from_candid_vec_n103(this._uploadFile, this._downloadFile, result);
    }
  }
  async listFusoProducts() {
    if (this.processError) {
      try {
        const result = await this.actor.listFusoProducts();
        return from_candid_vec_n104(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listFusoProducts();
      return from_candid_vec_n104(this._uploadFile, this._downloadFile, result);
    }
  }
  async listFusoProductsByCategory(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.listFusoProductsByCategory(to_candid_FusoCategory_n21(this._uploadFile, this._downloadFile, arg0));
        return from_candid_vec_n104(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listFusoProductsByCategory(to_candid_FusoCategory_n21(this._uploadFile, this._downloadFile, arg0));
      return from_candid_vec_n104(this._uploadFile, this._downloadFile, result);
    }
  }
  async listFusoSpecsByProduct(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.listFusoSpecsByProduct(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listFusoSpecsByProduct(arg0);
      return result;
    }
  }
  async listHomepageSliders() {
    if (this.processError) {
      try {
        const result = await this.actor.listHomepageSliders();
        return from_candid_vec_n105(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listHomepageSliders();
      return from_candid_vec_n105(this._uploadFile, this._downloadFile, result);
    }
  }
  async listLeads() {
    if (this.processError) {
      try {
        const result = await this.actor.listLeads();
        return from_candid_vec_n106(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listLeads();
      return from_candid_vec_n106(this._uploadFile, this._downloadFile, result);
    }
  }
  async listLogos() {
    if (this.processError) {
      try {
        const result = await this.actor.listLogos();
        return from_candid_vec_n107(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listLogos();
      return from_candid_vec_n107(this._uploadFile, this._downloadFile, result);
    }
  }
  async listMediaAssets() {
    if (this.processError) {
      try {
        const result = await this.actor.listMediaAssets();
        return from_candid_vec_n108(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listMediaAssets();
      return from_candid_vec_n108(this._uploadFile, this._downloadFile, result);
    }
  }
  async listMmksiAfterSaleImagesByProduct(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.listMmksiAfterSaleImagesByProduct(arg0);
        return from_candid_vec_n109(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listMmksiAfterSaleImagesByProduct(arg0);
      return from_candid_vec_n109(this._uploadFile, this._downloadFile, result);
    }
  }
  async listMmksiColorsByVariant(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.listMmksiColorsByVariant(arg0);
        return from_candid_vec_n112(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listMmksiColorsByVariant(arg0);
      return from_candid_vec_n112(this._uploadFile, this._downloadFile, result);
    }
  }
  async listMmksiFeatureImagesByProduct(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.listMmksiFeatureImagesByProduct(arg0);
        return from_candid_vec_n113(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listMmksiFeatureImagesByProduct(arg0);
      return from_candid_vec_n113(this._uploadFile, this._downloadFile, result);
    }
  }
  async listMmksiFootnotesByProduct(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.listMmksiFootnotesByProduct(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listMmksiFootnotesByProduct(arg0);
      return result;
    }
  }
  async listMmksiProducts() {
    if (this.processError) {
      try {
        const result = await this.actor.listMmksiProducts();
        return from_candid_vec_n114(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listMmksiProducts();
      return from_candid_vec_n114(this._uploadFile, this._downloadFile, result);
    }
  }
  async listMmksiSpecsByProduct(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.listMmksiSpecsByProduct(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listMmksiSpecsByProduct(arg0);
      return result;
    }
  }
  async listMmksiVariantsByProduct(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.listMmksiVariantsByProduct(arg0);
        return from_candid_vec_n115(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listMmksiVariantsByProduct(arg0);
      return from_candid_vec_n115(this._uploadFile, this._downloadFile, result);
    }
  }
  async listPromos() {
    if (this.processError) {
      try {
        const result = await this.actor.listPromos();
        return from_candid_vec_n116(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listPromos();
      return from_candid_vec_n116(this._uploadFile, this._downloadFile, result);
    }
  }
  async listRepliesByComment(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.listRepliesByComment(arg0);
        return from_candid_vec_n101(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listRepliesByComment(arg0);
      return from_candid_vec_n101(this._uploadFile, this._downloadFile, result);
    }
  }
  async listSocialLinks() {
    if (this.processError) {
      try {
        const result = await this.actor.listSocialLinks();
        return from_candid_vec_n117(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listSocialLinks();
      return from_candid_vec_n117(this._uploadFile, this._downloadFile, result);
    }
  }
  async listTestimonials() {
    if (this.processError) {
      try {
        const result = await this.actor.listTestimonials();
        return from_candid_vec_n122(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listTestimonials();
      return from_candid_vec_n122(this._uploadFile, this._downloadFile, result);
    }
  }
  async listUsers() {
    if (this.processError) {
      try {
        const result = await this.actor.listUsers();
        return from_candid_vec_n123(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listUsers();
      return from_candid_vec_n123(this._uploadFile, this._downloadFile, result);
    }
  }
  async reorderFusoProducts(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.reorderFusoProducts(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.reorderFusoProducts(arg0);
      return result;
    }
  }
  async reorderFusoSpecGroups(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.reorderFusoSpecGroups(arg0, arg1);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.reorderFusoSpecGroups(arg0, arg1);
      return result;
    }
  }
  async reorderFusoSpecRows(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.reorderFusoSpecRows(arg0, arg1);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.reorderFusoSpecRows(arg0, arg1);
      return result;
    }
  }
  async reorderFusoSpecTabs(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.reorderFusoSpecTabs(arg0, arg1);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.reorderFusoSpecTabs(arg0, arg1);
      return result;
    }
  }
  async reorderMmksiProducts(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.reorderMmksiProducts(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.reorderMmksiProducts(arg0);
      return result;
    }
  }
  async reorderPromos(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.reorderPromos(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.reorderPromos(arg0);
      return result;
    }
  }
  async reorderSpecColumns(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.reorderSpecColumns(arg0, arg1);
        return from_candid_variant_n74(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.reorderSpecColumns(arg0, arg1);
      return from_candid_variant_n74(this._uploadFile, this._downloadFile, result);
    }
  }
  async reorderSpecRows(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.reorderSpecRows(arg0, arg1);
        return from_candid_variant_n74(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.reorderSpecRows(arg0, arg1);
      return from_candid_variant_n74(this._uploadFile, this._downloadFile, result);
    }
  }
  async reorderSpecTabs(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.reorderSpecTabs(arg0, arg1);
        return from_candid_variant_n74(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.reorderSpecTabs(arg0, arg1);
      return from_candid_variant_n74(this._uploadFile, this._downloadFile, result);
    }
  }
  async reorderTestimonials(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.reorderTestimonials(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.reorderTestimonials(arg0);
      return result;
    }
  }
  async reportComment(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.reportComment(arg0, arg1);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.reportComment(arg0, arg1);
      return result;
    }
  }
  async resetVisitorStats() {
    if (this.processError) {
      try {
        const result = await this.actor.resetVisitorStats();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.resetVisitorStats();
      return result;
    }
  }
  async setLogo(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.setLogo(to_candid_LogoType_n82(this._uploadFile, this._downloadFile, arg0), to_candid_opt_n11(this._uploadFile, this._downloadFile, arg1));
        return from_candid_SiteLogo_n85(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.setLogo(to_candid_LogoType_n82(this._uploadFile, this._downloadFile, arg0), to_candid_opt_n11(this._uploadFile, this._downloadFile, arg1));
      return from_candid_SiteLogo_n85(this._uploadFile, this._downloadFile, result);
    }
  }
  async setMmksiAfterSaleImage(arg0, arg1, arg2) {
    if (this.processError) {
      try {
        const result = await this.actor.setMmksiAfterSaleImage(arg0, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg1), arg2);
        return from_candid_MmksiAfterSaleImage_n110(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.setMmksiAfterSaleImage(arg0, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg1), arg2);
      return from_candid_MmksiAfterSaleImage_n110(this._uploadFile, this._downloadFile, result);
    }
  }
  async setSeoMeta(arg0, arg1, arg2, arg3, arg4, arg5, arg6) {
    if (this.processError) {
      try {
        const result = await this.actor.setSeoMeta(arg0, arg1, arg2, arg3, arg4, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg5), arg6);
        return from_candid_SeoMeta_n96(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.setSeoMeta(arg0, arg1, arg2, arg3, arg4, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg5), arg6);
      return from_candid_SeoMeta_n96(this._uploadFile, this._downloadFile, result);
    }
  }
  async setSocialLink(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.setSocialLink(to_candid_SocialPlatform_n124(this._uploadFile, this._downloadFile, arg0), arg1);
        return from_candid_SocialLink_n118(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.setSocialLink(to_candid_SocialPlatform_n124(this._uploadFile, this._downloadFile, arg0), arg1);
      return from_candid_SocialLink_n118(this._uploadFile, this._downloadFile, result);
    }
  }
  async trackEvent(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.trackEvent(to_candid_AnalyticsEventType_n126(this._uploadFile, this._downloadFile, arg0), arg1);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.trackEvent(to_candid_AnalyticsEventType_n126(this._uploadFile, this._downloadFile, arg0), arg1);
      return result;
    }
  }
  async trackVisitor(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.trackVisitor(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.trackVisitor(arg0);
      return result;
    }
  }
  async unlikeComment(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.unlikeComment(arg0, arg1);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.unlikeComment(arg0, arg1);
      return result;
    }
  }
  async updateBlogPost(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9) {
    if (this.processError) {
      try {
        const result = await this.actor.updateBlogPost(arg0, arg1, arg2, arg3, arg4, arg5, arg6, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg7), arg8, arg9);
        return from_candid_opt_n75(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateBlogPost(arg0, arg1, arg2, arg3, arg4, arg5, arg6, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg7), arg8, arg9);
      return from_candid_opt_n75(this._uploadFile, this._downloadFile, result);
    }
  }
  async updateCreditRequirement(arg0, arg1, arg2) {
    if (this.processError) {
      try {
        const result = await this.actor.updateCreditRequirement(arg0, arg1, arg2);
        return from_candid_opt_n128(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateCreditRequirement(arg0, arg1, arg2);
      return from_candid_opt_n128(this._uploadFile, this._downloadFile, result);
    }
  }
  async updateCreditSettings(arg0, arg1, arg2, arg3, arg4) {
    if (this.processError) {
      try {
        const result = await this.actor.updateCreditSettings(arg0, arg1, arg2, arg3, arg4);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateCreditSettings(arg0, arg1, arg2, arg3, arg4);
      return result;
    }
  }
  async updateFusoImage(arg0, arg1, arg2, arg3, arg4, arg5) {
    if (this.processError) {
      try {
        const result = await this.actor.updateFusoImage(arg0, to_candid_FusoImageType_n15(this._uploadFile, this._downloadFile, arg1), arg2, arg3, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg4), arg5);
        return from_candid_opt_n129(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateFusoImage(arg0, to_candid_FusoImageType_n15(this._uploadFile, this._downloadFile, arg1), arg2, arg3, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg4), arg5);
      return from_candid_opt_n129(this._uploadFile, this._downloadFile, result);
    }
  }
  async updateFusoProduct(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11) {
    if (this.processError) {
      try {
        const result = await this.actor.updateFusoProduct(arg0, arg1, arg2, to_candid_FusoCategory_n21(this._uploadFile, this._downloadFile, arg3), arg4, to_candid_opt_n8(this._uploadFile, this._downloadFile, arg5), arg6, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg7), to_candid_opt_n11(this._uploadFile, this._downloadFile, arg8), to_candid_opt_n11(this._uploadFile, this._downloadFile, arg9), arg10, arg11);
        return from_candid_opt_n78(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateFusoProduct(arg0, arg1, arg2, to_candid_FusoCategory_n21(this._uploadFile, this._downloadFile, arg3), arg4, to_candid_opt_n8(this._uploadFile, this._downloadFile, arg5), arg6, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg7), to_candid_opt_n11(this._uploadFile, this._downloadFile, arg8), to_candid_opt_n11(this._uploadFile, this._downloadFile, arg9), arg10, arg11);
      return from_candid_opt_n78(this._uploadFile, this._downloadFile, result);
    }
  }
  async updateFusoSpecCell(arg0, arg1, arg2, arg3) {
    if (this.processError) {
      try {
        const result = await this.actor.updateFusoSpecCell(arg0, arg1, arg2, arg3);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateFusoSpecCell(arg0, arg1, arg2, arg3);
      return result;
    }
  }
  async updateFusoSpecGroup(arg0, arg1, arg2, arg3, arg4) {
    if (this.processError) {
      try {
        const result = await this.actor.updateFusoSpecGroup(arg0, arg1, arg2, arg3, arg4);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateFusoSpecGroup(arg0, arg1, arg2, arg3, arg4);
      return result;
    }
  }
  async updateFusoSpecRow(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.updateFusoSpecRow(arg0, arg1);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateFusoSpecRow(arg0, arg1);
      return result;
    }
  }
  async updateFusoSpecTab(arg0, arg1, arg2, arg3) {
    if (this.processError) {
      try {
        const result = await this.actor.updateFusoSpecTab(arg0, arg1, arg2, arg3);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateFusoSpecTab(arg0, arg1, arg2, arg3);
      return result;
    }
  }
  async updateHeroSettings(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.updateHeroSettings(to_candid_HeroSettings_n130(this._uploadFile, this._downloadFile, arg0));
        return from_candid_HeroSettings_n79(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateHeroSettings(to_candid_HeroSettings_n130(this._uploadFile, this._downloadFile, arg0));
      return from_candid_HeroSettings_n79(this._uploadFile, this._downloadFile, result);
    }
  }
  async updateHomepageSlider(arg0, arg1, arg2, arg3, arg4) {
    if (this.processError) {
      try {
        const result = await this.actor.updateHomepageSlider(arg0, arg1, arg2, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg3), arg4);
        return from_candid_opt_n132(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateHomepageSlider(arg0, arg1, arg2, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg3), arg4);
      return from_candid_opt_n132(this._uploadFile, this._downloadFile, result);
    }
  }
  async updateMmksiProduct(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10) {
    if (this.processError) {
      try {
        const result = await this.actor.updateMmksiProduct(arg0, arg1, arg2, to_candid_MmksiCategory_n43(this._uploadFile, this._downloadFile, arg3), arg4, to_candid_HeroType_n45(this._uploadFile, this._downloadFile, arg5), to_candid_opt_n11(this._uploadFile, this._downloadFile, arg6), to_candid_opt_n11(this._uploadFile, this._downloadFile, arg7), to_candid_opt_n11(this._uploadFile, this._downloadFile, arg8), arg9, arg10);
        return from_candid_opt_n90(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateMmksiProduct(arg0, arg1, arg2, to_candid_MmksiCategory_n43(this._uploadFile, this._downloadFile, arg3), arg4, to_candid_HeroType_n45(this._uploadFile, this._downloadFile, arg5), to_candid_opt_n11(this._uploadFile, this._downloadFile, arg6), to_candid_opt_n11(this._uploadFile, this._downloadFile, arg7), to_candid_opt_n11(this._uploadFile, this._downloadFile, arg8), arg9, arg10);
      return from_candid_opt_n90(this._uploadFile, this._downloadFile, result);
    }
  }
  async updateMmksiVariant(arg0, arg1, arg2, arg3, arg4, arg5) {
    if (this.processError) {
      try {
        const result = await this.actor.updateMmksiVariant(arg0, arg1, arg2, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg3), arg4, arg5);
        return from_candid_opt_n91(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateMmksiVariant(arg0, arg1, arg2, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg3), arg4, arg5);
      return from_candid_opt_n91(this._uploadFile, this._downloadFile, result);
    }
  }
  async updateMmksiVariantColor(arg0, arg1, arg2, arg3, arg4) {
    if (this.processError) {
      try {
        const result = await this.actor.updateMmksiVariantColor(arg0, arg1, arg2, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg3), to_candid_opt_n11(this._uploadFile, this._downloadFile, arg4));
        return from_candid_opt_n133(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateMmksiVariantColor(arg0, arg1, arg2, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg3), to_candid_opt_n11(this._uploadFile, this._downloadFile, arg4));
      return from_candid_opt_n133(this._uploadFile, this._downloadFile, result);
    }
  }
  async updatePromo(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8) {
    if (this.processError) {
      try {
        const result = await this.actor.updatePromo(arg0, arg1, arg2, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg3), arg4, arg5, arg6, arg7, arg8);
        return from_candid_opt_n92(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updatePromo(arg0, arg1, arg2, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg3), arg4, arg5, arg6, arg7, arg8);
      return from_candid_opt_n92(this._uploadFile, this._downloadFile, result);
    }
  }
  async updateSalesProfile(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.updateSalesProfile(arg0, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg1));
        return from_candid_SalesProfile_n93(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateSalesProfile(arg0, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg1));
      return from_candid_SalesProfile_n93(this._uploadFile, this._downloadFile, result);
    }
  }
  async updateSiteSettings(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.updateSiteSettings(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateSiteSettings(arg0);
      return result;
    }
  }
  async updateSpecCell(arg0, arg1, arg2) {
    if (this.processError) {
      try {
        const result = await this.actor.updateSpecCell(arg0, arg1, arg2);
        return from_candid_variant_n59(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateSpecCell(arg0, arg1, arg2);
      return from_candid_variant_n59(this._uploadFile, this._downloadFile, result);
    }
  }
  async updateSpecColumn(arg0, arg1, arg2) {
    if (this.processError) {
      try {
        const result = await this.actor.updateSpecColumn(arg0, arg1, arg2);
        return from_candid_variant_n60(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateSpecColumn(arg0, arg1, arg2);
      return from_candid_variant_n60(this._uploadFile, this._downloadFile, result);
    }
  }
  async updateSpecHeader(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.updateSpecHeader(arg0, arg1);
        return from_candid_variant_n73(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateSpecHeader(arg0, arg1);
      return from_candid_variant_n73(this._uploadFile, this._downloadFile, result);
    }
  }
  async updateSpecRow(arg0, arg1, arg2) {
    if (this.processError) {
      try {
        const result = await this.actor.updateSpecRow(arg0, arg1, arg2);
        return from_candid_variant_n61(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateSpecRow(arg0, arg1, arg2);
      return from_candid_variant_n61(this._uploadFile, this._downloadFile, result);
    }
  }
  async updateSpecTab(arg0, arg1, arg2, arg3) {
    if (this.processError) {
      try {
        const result = await this.actor.updateSpecTab(arg0, arg1, arg2, arg3);
        return from_candid_variant_n62(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateSpecTab(arg0, arg1, arg2, arg3);
      return from_candid_variant_n62(this._uploadFile, this._downloadFile, result);
    }
  }
  async updateTestimonial(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9) {
    if (this.processError) {
      try {
        const result = await this.actor.updateTestimonial(arg0, arg1, arg2, arg3, arg4, arg5, arg6, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg7), arg8, arg9);
        return from_candid_opt_n98(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateTestimonial(arg0, arg1, arg2, arg3, arg4, arg5, arg6, to_candid_opt_n11(this._uploadFile, this._downloadFile, arg7), arg8, arg9);
      return from_candid_opt_n98(this._uploadFile, this._downloadFile, result);
    }
  }
  async updateUser(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.updateUser(arg0, to_candid_UserRole_n65(this._uploadFile, this._downloadFile, arg1));
        return from_candid_opt_n99(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateUser(arg0, to_candid_UserRole_n65(this._uploadFile, this._downloadFile, arg1));
      return from_candid_opt_n99(this._uploadFile, this._downloadFile, result);
    }
  }
}
function from_candid_BlogComment_n9(_uploadFile, _downloadFile, value) {
  return from_candid_record_n10(_uploadFile, _downloadFile, value);
}
function from_candid_BlogPost_n12(_uploadFile, _downloadFile, value) {
  return from_candid_record_n13(_uploadFile, _downloadFile, value);
}
function from_candid_FileType_n39(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n40(_uploadFile, _downloadFile, value);
}
function from_candid_FusoCategory_n25(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n26(_uploadFile, _downloadFile, value);
}
function from_candid_FusoImageType_n19(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n20(_uploadFile, _downloadFile, value);
}
function from_candid_FusoImage_n17(_uploadFile, _downloadFile, value) {
  return from_candid_record_n18(_uploadFile, _downloadFile, value);
}
function from_candid_FusoProduct_n23(_uploadFile, _downloadFile, value) {
  return from_candid_record_n24(_uploadFile, _downloadFile, value);
}
function from_candid_HeroSettings_n79(_uploadFile, _downloadFile, value) {
  return from_candid_record_n80(_uploadFile, _downloadFile, value);
}
function from_candid_HeroType_n49(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n50(_uploadFile, _downloadFile, value);
}
function from_candid_HomepageSlider_n27(_uploadFile, _downloadFile, value) {
  return from_candid_record_n28(_uploadFile, _downloadFile, value);
}
function from_candid_LeadSource_n33(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n34(_uploadFile, _downloadFile, value);
}
function from_candid_Lead_n31(_uploadFile, _downloadFile, value) {
  return from_candid_record_n32(_uploadFile, _downloadFile, value);
}
function from_candid_LogoType_n87(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n88(_uploadFile, _downloadFile, value);
}
function from_candid_MediaAsset_n37(_uploadFile, _downloadFile, value) {
  return from_candid_record_n38(_uploadFile, _downloadFile, value);
}
function from_candid_MmksiAfterSaleImage_n110(_uploadFile, _downloadFile, value) {
  return from_candid_record_n111(_uploadFile, _downloadFile, value);
}
function from_candid_MmksiCategory_n51(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n52(_uploadFile, _downloadFile, value);
}
function from_candid_MmksiFeatureImage_n41(_uploadFile, _downloadFile, value) {
  return from_candid_record_n42(_uploadFile, _downloadFile, value);
}
function from_candid_MmksiProduct_n47(_uploadFile, _downloadFile, value) {
  return from_candid_record_n48(_uploadFile, _downloadFile, value);
}
function from_candid_MmksiVariantColor_n55(_uploadFile, _downloadFile, value) {
  return from_candid_record_n56(_uploadFile, _downloadFile, value);
}
function from_candid_MmksiVariant_n53(_uploadFile, _downloadFile, value) {
  return from_candid_record_n54(_uploadFile, _downloadFile, value);
}
function from_candid_Promo_n57(_uploadFile, _downloadFile, value) {
  return from_candid_record_n58(_uploadFile, _downloadFile, value);
}
function from_candid_SalesProfile_n93(_uploadFile, _downloadFile, value) {
  return from_candid_record_n94(_uploadFile, _downloadFile, value);
}
function from_candid_SeoMeta_n96(_uploadFile, _downloadFile, value) {
  return from_candid_record_n97(_uploadFile, _downloadFile, value);
}
function from_candid_SiteLogo_n85(_uploadFile, _downloadFile, value) {
  return from_candid_record_n86(_uploadFile, _downloadFile, value);
}
function from_candid_SocialLink_n118(_uploadFile, _downloadFile, value) {
  return from_candid_record_n119(_uploadFile, _downloadFile, value);
}
function from_candid_SocialPlatform_n120(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n121(_uploadFile, _downloadFile, value);
}
function from_candid_Testimonial_n63(_uploadFile, _downloadFile, value) {
  return from_candid_record_n64(_uploadFile, _downloadFile, value);
}
function from_candid_UserRole__1_n76(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n77(_uploadFile, _downloadFile, value);
}
function from_candid_UserRole_n69(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n70(_uploadFile, _downloadFile, value);
}
function from_candid_User_n67(_uploadFile, _downloadFile, value) {
  return from_candid_record_n68(_uploadFile, _downloadFile, value);
}
function from_candid__ImmutableObjectStorageRefillResult_n4(_uploadFile, _downloadFile, value) {
  return from_candid_record_n5(_uploadFile, _downloadFile, value);
}
function from_candid_opt_n128(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : value[0];
}
function from_candid_opt_n129(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : from_candid_FusoImage_n17(_uploadFile, _downloadFile, value[0]);
}
function from_candid_opt_n132(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : from_candid_HomepageSlider_n27(_uploadFile, _downloadFile, value[0]);
}
function from_candid_opt_n133(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : from_candid_MmksiVariantColor_n55(_uploadFile, _downloadFile, value[0]);
}
function from_candid_opt_n14(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : value[0];
}
function from_candid_opt_n6(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : value[0];
}
function from_candid_opt_n7(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : value[0];
}
function from_candid_opt_n75(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : from_candid_BlogPost_n12(_uploadFile, _downloadFile, value[0]);
}
function from_candid_opt_n78(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : from_candid_FusoProduct_n23(_uploadFile, _downloadFile, value[0]);
}
function from_candid_opt_n81(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : from_candid_Lead_n31(_uploadFile, _downloadFile, value[0]);
}
function from_candid_opt_n84(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : from_candid_SiteLogo_n85(_uploadFile, _downloadFile, value[0]);
}
function from_candid_opt_n89(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : from_candid_MediaAsset_n37(_uploadFile, _downloadFile, value[0]);
}
function from_candid_opt_n90(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : from_candid_MmksiProduct_n47(_uploadFile, _downloadFile, value[0]);
}
function from_candid_opt_n91(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : from_candid_MmksiVariant_n53(_uploadFile, _downloadFile, value[0]);
}
function from_candid_opt_n92(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : from_candid_Promo_n57(_uploadFile, _downloadFile, value[0]);
}
function from_candid_opt_n95(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : from_candid_SeoMeta_n96(_uploadFile, _downloadFile, value[0]);
}
function from_candid_opt_n98(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : from_candid_Testimonial_n63(_uploadFile, _downloadFile, value[0]);
}
function from_candid_opt_n99(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : from_candid_User_n67(_uploadFile, _downloadFile, value[0]);
}
function from_candid_record_n10(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    isApproved: value.isApproved,
    likeCount: value.likeCount,
    isDeleted: value.isDeleted,
    content: value.content,
    name: value.name,
    createdAt: value.createdAt,
    email: value.email,
    level: value.level,
    parentId: record_opt_to_undefined(from_candid_opt_n7(_uploadFile, _downloadFile, value.parentId)),
    postId: value.postId
  };
}
function from_candid_record_n111(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    slot: value.slot,
    productId: value.productId,
    imageId: record_opt_to_undefined(from_candid_opt_n14(_uploadFile, _downloadFile, value.imageId))
  };
}
function from_candid_record_n119(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    url: value.url,
    platform: from_candid_SocialPlatform_n120(_uploadFile, _downloadFile, value.platform)
  };
}
function from_candid_record_n13(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    categoryId: value.categoryId,
    title: value.title,
    content: value.content,
    displayOrder: value.displayOrder,
    createdAt: value.createdAt,
    slug: value.slug,
    isActive: value.isActive,
    author: value.author,
    summary: value.summary,
    updatedAt: value.updatedAt,
    coverId: record_opt_to_undefined(from_candid_opt_n14(_uploadFile, _downloadFile, value.coverId))
  };
}
function from_candid_record_n18(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    title: value.title,
    imageType: from_candid_FusoImageType_n19(_uploadFile, _downloadFile, value.imageType),
    displayOrder: value.displayOrder,
    description: value.description,
    productId: value.productId,
    mediaId: record_opt_to_undefined(from_candid_opt_n14(_uploadFile, _downloadFile, value.mediaId))
  };
}
function from_candid_record_n24(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    subcategory: value.subcategory,
    displayOrder: value.displayOrder,
    name: value.name,
    createdAt: value.createdAt,
    slug: value.slug,
    description: value.description,
    mainImageId: record_opt_to_undefined(from_candid_opt_n14(_uploadFile, _downloadFile, value.mainImageId)),
    isActive: value.isActive,
    heroImageId: record_opt_to_undefined(from_candid_opt_n14(_uploadFile, _downloadFile, value.heroImageId)),
    updatedAt: value.updatedAt,
    brochureId: record_opt_to_undefined(from_candid_opt_n14(_uploadFile, _downloadFile, value.brochureId)),
    category: from_candid_FusoCategory_n25(_uploadFile, _downloadFile, value.category),
    priceChassisMin: record_opt_to_undefined(from_candid_opt_n7(_uploadFile, _downloadFile, value.priceChassisMin))
  };
}
function from_candid_record_n28(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    title: value.title,
    displayOrder: value.displayOrder,
    mediaId: record_opt_to_undefined(from_candid_opt_n14(_uploadFile, _downloadFile, value.mediaId)),
    subtitle: value.subtitle
  };
}
function from_candid_record_n32(_uploadFile, _downloadFile, value) {
  return {
    dp: record_opt_to_undefined(from_candid_opt_n7(_uploadFile, _downloadFile, value.dp)),
    id: value.id,
    otr: record_opt_to_undefined(from_candid_opt_n7(_uploadFile, _downloadFile, value.otr)),
    tenor: record_opt_to_undefined(from_candid_opt_n7(_uploadFile, _downloadFile, value.tenor)),
    source: from_candid_LeadSource_n33(_uploadFile, _downloadFile, value.source),
    name: value.name,
    createdAt: value.createdAt,
    email: value.email,
    message: record_opt_to_undefined(from_candid_opt_n14(_uploadFile, _downloadFile, value.message)),
    address: value.address,
    vehicleContext: record_opt_to_undefined(from_candid_opt_n14(_uploadFile, _downloadFile, value.vehicleContext)),
    vehicle: value.vehicle,
    phone: value.phone
  };
}
function from_candid_record_n38(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    createdAt: value.createdAt,
    fileName: value.fileName,
    fileSize: value.fileSize,
    fileType: from_candid_FileType_n39(_uploadFile, _downloadFile, value.fileType),
    fileUrl: value.fileUrl
  };
}
function from_candid_record_n42(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    title: value.title,
    displayOrder: value.displayOrder,
    description: value.description,
    productId: value.productId,
    imageId: record_opt_to_undefined(from_candid_opt_n14(_uploadFile, _downloadFile, value.imageId))
  };
}
function from_candid_record_n48(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    displayOrder: value.displayOrder,
    name: value.name,
    createdAt: value.createdAt,
    slug: value.slug,
    heroType: from_candid_HeroType_n49(_uploadFile, _downloadFile, value.heroType),
    description: value.description,
    isActive: value.isActive,
    updatedAt: value.updatedAt,
    brochureId: record_opt_to_undefined(from_candid_opt_n14(_uploadFile, _downloadFile, value.brochureId)),
    category: from_candid_MmksiCategory_n51(_uploadFile, _downloadFile, value.category),
    heroMediaId: record_opt_to_undefined(from_candid_opt_n14(_uploadFile, _downloadFile, value.heroMediaId)),
    titleImageId: record_opt_to_undefined(from_candid_opt_n14(_uploadFile, _downloadFile, value.titleImageId))
  };
}
function from_candid_record_n5(_uploadFile, _downloadFile, value) {
  return {
    success: record_opt_to_undefined(from_candid_opt_n6(_uploadFile, _downloadFile, value.success)),
    topped_up_amount: record_opt_to_undefined(from_candid_opt_n7(_uploadFile, _downloadFile, value.topped_up_amount))
  };
}
function from_candid_record_n54(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    isPremium: value.isPremium,
    displayOrder: value.displayOrder,
    name: value.name,
    thumbnailId: record_opt_to_undefined(from_candid_opt_n14(_uploadFile, _downloadFile, value.thumbnailId)),
    productId: value.productId,
    price: value.price
  };
}
function from_candid_record_n56(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    colorName: value.colorName,
    swatchImageId: record_opt_to_undefined(from_candid_opt_n14(_uploadFile, _downloadFile, value.swatchImageId)),
    carImageId: record_opt_to_undefined(from_candid_opt_n14(_uploadFile, _downloadFile, value.carImageId)),
    variantId: value.variantId,
    price: value.price
  };
}
function from_candid_record_n58(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    title: value.title,
    endDate: value.endDate,
    bannerId: record_opt_to_undefined(from_candid_opt_n14(_uploadFile, _downloadFile, value.bannerId)),
    displayOrder: value.displayOrder,
    createdAt: value.createdAt,
    slug: value.slug,
    description: value.description,
    isActive: value.isActive,
    updatedAt: value.updatedAt,
    startDate: value.startDate
  };
}
function from_candid_record_n64(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    content: value.content,
    purchaseDate: value.purchaseDate,
    displayOrder: value.displayOrder,
    city: value.city,
    name: value.name,
    createdAt: value.createdAt,
    isActive: value.isActive,
    vehicle: value.vehicle,
    rating: value.rating,
    photoId: record_opt_to_undefined(from_candid_opt_n14(_uploadFile, _downloadFile, value.photoId))
  };
}
function from_candid_record_n68(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    createdAt: value.createdAt,
    role: from_candid_UserRole_n69(_uploadFile, _downloadFile, value.role),
    principalId: value.principalId
  };
}
function from_candid_record_n80(_uploadFile, _downloadFile, value) {
  return {
    fusoLightDutyHeroId: record_opt_to_undefined(from_candid_opt_n14(_uploadFile, _downloadFile, value.fusoLightDutyHeroId)),
    fusoTractorHeadHeroId: record_opt_to_undefined(from_candid_opt_n14(_uploadFile, _downloadFile, value.fusoTractorHeadHeroId)),
    promoHeroImageUrl: record_opt_to_undefined(from_candid_opt_n14(_uploadFile, _downloadFile, value.promoHeroImageUrl)),
    fusoMediumDutyHeroId: record_opt_to_undefined(from_candid_opt_n14(_uploadFile, _downloadFile, value.fusoMediumDutyHeroId)),
    heroVideoId: record_opt_to_undefined(from_candid_opt_n14(_uploadFile, _downloadFile, value.heroVideoId)),
    mmksiCatalogHeroId: record_opt_to_undefined(from_candid_opt_n14(_uploadFile, _downloadFile, value.mmksiCatalogHeroId)),
    fusoHeroId: record_opt_to_undefined(from_candid_opt_n14(_uploadFile, _downloadFile, value.fusoHeroId))
  };
}
function from_candid_record_n86(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    logoType: from_candid_LogoType_n87(_uploadFile, _downloadFile, value.logoType),
    mediaId: record_opt_to_undefined(from_candid_opt_n14(_uploadFile, _downloadFile, value.mediaId))
  };
}
function from_candid_record_n94(_uploadFile, _downloadFile, value) {
  return {
    name: value.name,
    photoId: record_opt_to_undefined(from_candid_opt_n14(_uploadFile, _downloadFile, value.photoId))
  };
}
function from_candid_record_n97(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    metaDescription: value.metaDescription,
    ogImageId: record_opt_to_undefined(from_candid_opt_n14(_uploadFile, _downloadFile, value.ogImageId)),
    metaKeywords: value.metaKeywords,
    entityId: value.entityId,
    metaTitle: value.metaTitle,
    canonicalUrl: value.canonicalUrl,
    entityType: value.entityType
  };
}
function from_candid_variant_n100(_uploadFile, _downloadFile, value) {
  return "ok" in value ? {
    __kind__: "ok",
    ok: value.ok
  } : "err" in value ? {
    __kind__: "err",
    err: value.err
  } : value;
}
function from_candid_variant_n121(_uploadFile, _downloadFile, value) {
  return "tiktok" in value ? "tiktok" : "twitter" in value ? "twitter" : "instagram" in value ? "instagram" : "facebook" in value ? "facebook" : "youtube" in value ? "youtube" : value;
}
function from_candid_variant_n20(_uploadFile, _downloadFile, value) {
  return "cabin" in value ? "cabin" : "karoseri" in value ? "karoseri" : "chassis" in value ? "chassis" : value;
}
function from_candid_variant_n26(_uploadFile, _downloadFile, value) {
  return "tractor_head" in value ? "tractor_head" : "medium_duty" in value ? "medium_duty" : "light_duty" in value ? "light_duty" : value;
}
function from_candid_variant_n34(_uploadFile, _downloadFile, value) {
  return "cta" in value ? "cta" : "simulasi" in value ? "simulasi" : "kontak" in value ? "kontak" : value;
}
function from_candid_variant_n40(_uploadFile, _downloadFile, value) {
  return "pdf" in value ? "pdf" : "video" in value ? "video" : "image" in value ? "image" : value;
}
function from_candid_variant_n50(_uploadFile, _downloadFile, value) {
  return "video" in value ? "video" : "image" in value ? "image" : value;
}
function from_candid_variant_n52(_uploadFile, _downloadFile, value) {
  return "passenger" in value ? "passenger" : "commercial" in value ? "commercial" : value;
}
function from_candid_variant_n59(_uploadFile, _downloadFile, value) {
  return "ok" in value ? {
    __kind__: "ok",
    ok: value.ok
  } : "err" in value ? {
    __kind__: "err",
    err: value.err
  } : value;
}
function from_candid_variant_n60(_uploadFile, _downloadFile, value) {
  return "ok" in value ? {
    __kind__: "ok",
    ok: value.ok
  } : "err" in value ? {
    __kind__: "err",
    err: value.err
  } : value;
}
function from_candid_variant_n61(_uploadFile, _downloadFile, value) {
  return "ok" in value ? {
    __kind__: "ok",
    ok: value.ok
  } : "err" in value ? {
    __kind__: "err",
    err: value.err
  } : value;
}
function from_candid_variant_n62(_uploadFile, _downloadFile, value) {
  return "ok" in value ? {
    __kind__: "ok",
    ok: value.ok
  } : "err" in value ? {
    __kind__: "err",
    err: value.err
  } : value;
}
function from_candid_variant_n70(_uploadFile, _downloadFile, value) {
  return "admin" in value ? "admin" : "super_admin" in value ? "super_admin" : value;
}
function from_candid_variant_n73(_uploadFile, _downloadFile, value) {
  return "ok" in value ? {
    __kind__: "ok",
    ok: value.ok
  } : "err" in value ? {
    __kind__: "err",
    err: value.err
  } : value;
}
function from_candid_variant_n74(_uploadFile, _downloadFile, value) {
  return "ok" in value ? {
    __kind__: "ok",
    ok: value.ok
  } : "err" in value ? {
    __kind__: "err",
    err: value.err
  } : value;
}
function from_candid_variant_n77(_uploadFile, _downloadFile, value) {
  return "admin" in value ? "admin" : "user" in value ? "user" : "guest" in value ? "guest" : value;
}
function from_candid_variant_n88(_uploadFile, _downloadFile, value) {
  return "main" in value ? "main" : "navbarMmksi" in value ? "navbarMmksi" : "navbarFuso" in value ? "navbarFuso" : "favicon" in value ? "favicon" : "adminLogin" in value ? "adminLogin" : "footer" in value ? "footer" : value;
}
function from_candid_vec_n101(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_BlogComment_n9(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n102(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_BlogPost_n12(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n103(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_FusoImage_n17(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n104(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_FusoProduct_n23(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n105(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_HomepageSlider_n27(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n106(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_Lead_n31(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n107(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_SiteLogo_n85(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n108(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_MediaAsset_n37(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n109(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_MmksiAfterSaleImage_n110(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n112(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_MmksiVariantColor_n55(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n113(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_MmksiFeatureImage_n41(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n114(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_MmksiProduct_n47(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n115(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_MmksiVariant_n53(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n116(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_Promo_n57(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n117(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_SocialLink_n118(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n122(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_Testimonial_n63(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n123(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_User_n67(_uploadFile, _downloadFile, x));
}
function to_candid_AnalyticsEventType_n126(_uploadFile, _downloadFile, value) {
  return to_candid_variant_n127(_uploadFile, _downloadFile, value);
}
function to_candid_FileType_n35(_uploadFile, _downloadFile, value) {
  return to_candid_variant_n36(_uploadFile, _downloadFile, value);
}
function to_candid_FusoCategory_n21(_uploadFile, _downloadFile, value) {
  return to_candid_variant_n22(_uploadFile, _downloadFile, value);
}
function to_candid_FusoImageType_n15(_uploadFile, _downloadFile, value) {
  return to_candid_variant_n16(_uploadFile, _downloadFile, value);
}
function to_candid_HeroSettings_n130(_uploadFile, _downloadFile, value) {
  return to_candid_record_n131(_uploadFile, _downloadFile, value);
}
function to_candid_HeroType_n45(_uploadFile, _downloadFile, value) {
  return to_candid_variant_n46(_uploadFile, _downloadFile, value);
}
function to_candid_LeadSource_n29(_uploadFile, _downloadFile, value) {
  return to_candid_variant_n30(_uploadFile, _downloadFile, value);
}
function to_candid_LogoType_n82(_uploadFile, _downloadFile, value) {
  return to_candid_variant_n83(_uploadFile, _downloadFile, value);
}
function to_candid_MmksiCategory_n43(_uploadFile, _downloadFile, value) {
  return to_candid_variant_n44(_uploadFile, _downloadFile, value);
}
function to_candid_SocialPlatform_n124(_uploadFile, _downloadFile, value) {
  return to_candid_variant_n125(_uploadFile, _downloadFile, value);
}
function to_candid_UserRole__1_n71(_uploadFile, _downloadFile, value) {
  return to_candid_variant_n72(_uploadFile, _downloadFile, value);
}
function to_candid_UserRole_n65(_uploadFile, _downloadFile, value) {
  return to_candid_variant_n66(_uploadFile, _downloadFile, value);
}
function to_candid__ImmutableObjectStorageRefillInformation_n2(_uploadFile, _downloadFile, value) {
  return to_candid_record_n3(_uploadFile, _downloadFile, value);
}
function to_candid_opt_n1(_uploadFile, _downloadFile, value) {
  return value === null ? candid_none() : candid_some(to_candid__ImmutableObjectStorageRefillInformation_n2(_uploadFile, _downloadFile, value));
}
function to_candid_opt_n11(_uploadFile, _downloadFile, value) {
  return value === null ? candid_none() : candid_some(value);
}
function to_candid_opt_n8(_uploadFile, _downloadFile, value) {
  return value === null ? candid_none() : candid_some(value);
}
function to_candid_record_n131(_uploadFile, _downloadFile, value) {
  return {
    fusoLightDutyHeroId: value.fusoLightDutyHeroId ? candid_some(value.fusoLightDutyHeroId) : candid_none(),
    fusoTractorHeadHeroId: value.fusoTractorHeadHeroId ? candid_some(value.fusoTractorHeadHeroId) : candid_none(),
    promoHeroImageUrl: value.promoHeroImageUrl ? candid_some(value.promoHeroImageUrl) : candid_none(),
    fusoMediumDutyHeroId: value.fusoMediumDutyHeroId ? candid_some(value.fusoMediumDutyHeroId) : candid_none(),
    heroVideoId: value.heroVideoId ? candid_some(value.heroVideoId) : candid_none(),
    mmksiCatalogHeroId: value.mmksiCatalogHeroId ? candid_some(value.mmksiCatalogHeroId) : candid_none(),
    fusoHeroId: value.fusoHeroId ? candid_some(value.fusoHeroId) : candid_none()
  };
}
function to_candid_record_n3(_uploadFile, _downloadFile, value) {
  return {
    proposed_top_up_amount: value.proposed_top_up_amount ? candid_some(value.proposed_top_up_amount) : candid_none()
  };
}
function to_candid_variant_n125(_uploadFile, _downloadFile, value) {
  return value == "tiktok" ? {
    tiktok: null
  } : value == "twitter" ? {
    twitter: null
  } : value == "instagram" ? {
    instagram: null
  } : value == "facebook" ? {
    facebook: null
  } : value == "youtube" ? {
    youtube: null
  } : value;
}
function to_candid_variant_n127(_uploadFile, _downloadFile, value) {
  return value == "form_submit" ? {
    form_submit: null
  } : value == "whatsapp_click" ? {
    whatsapp_click: null
  } : value;
}
function to_candid_variant_n16(_uploadFile, _downloadFile, value) {
  return value == "cabin" ? {
    cabin: null
  } : value == "karoseri" ? {
    karoseri: null
  } : value == "chassis" ? {
    chassis: null
  } : value;
}
function to_candid_variant_n22(_uploadFile, _downloadFile, value) {
  return value == "tractor_head" ? {
    tractor_head: null
  } : value == "medium_duty" ? {
    medium_duty: null
  } : value == "light_duty" ? {
    light_duty: null
  } : value;
}
function to_candid_variant_n30(_uploadFile, _downloadFile, value) {
  return value == "cta" ? {
    cta: null
  } : value == "simulasi" ? {
    simulasi: null
  } : value == "kontak" ? {
    kontak: null
  } : value;
}
function to_candid_variant_n36(_uploadFile, _downloadFile, value) {
  return value == "pdf" ? {
    pdf: null
  } : value == "video" ? {
    video: null
  } : value == "image" ? {
    image: null
  } : value;
}
function to_candid_variant_n44(_uploadFile, _downloadFile, value) {
  return value == "passenger" ? {
    passenger: null
  } : value == "commercial" ? {
    commercial: null
  } : value;
}
function to_candid_variant_n46(_uploadFile, _downloadFile, value) {
  return value == "video" ? {
    video: null
  } : value == "image" ? {
    image: null
  } : value;
}
function to_candid_variant_n66(_uploadFile, _downloadFile, value) {
  return value == "admin" ? {
    admin: null
  } : value == "super_admin" ? {
    super_admin: null
  } : value;
}
function to_candid_variant_n72(_uploadFile, _downloadFile, value) {
  return value == "admin" ? {
    admin: null
  } : value == "user" ? {
    user: null
  } : value == "guest" ? {
    guest: null
  } : value;
}
function to_candid_variant_n83(_uploadFile, _downloadFile, value) {
  return value == "main" ? {
    main: null
  } : value == "navbarMmksi" ? {
    navbarMmksi: null
  } : value == "navbarFuso" ? {
    navbarFuso: null
  } : value == "favicon" ? {
    favicon: null
  } : value == "adminLogin" ? {
    adminLogin: null
  } : value == "footer" ? {
    footer: null
  } : value;
}
function createActor(canisterId, _uploadFile, _downloadFile, options = {}) {
  const agent = options.agent || HttpAgent.createSync({
    ...options.agentOptions
  });
  if (options.agent && options.agentOptions) {
    console.warn("Detected both agent and agentOptions passed to createActor. Ignoring agentOptions and proceeding with the provided agent.");
  }
  const actor = Actor.createActor(idlFactory, {
    agent,
    canisterId,
    ...options.actorOptions
  });
  return new Backend(actor, _uploadFile, _downloadFile, options.processError);
}
export {
  AnalyticsEventType as A,
  ExternalBlob as E,
  FusoCategory as F,
  HeroType as H,
  LeadSource as L,
  MmksiCategory as M,
  SocialPlatform as S,
  UserRole as U,
  useQuery as a,
  FusoImageType as b,
  createActor as c,
  useMutation as d,
  FileType as e,
  LogoType as f,
  useActor as u
};
