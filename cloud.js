/* Supabase REST client: password auth, memory-only tokens, immutable count events. */
window.HemoCloud = (() => {
  const config = window.HEMO_AUTH_CONFIG || {};
  const base = String(config.url || "").replace(/\/$/, "");
  const key = String(config.publishableKey || "");
  const configured = /^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(base) && /^sb_publishable_[A-Za-z0-9_-]+$/.test(key);
  let auth = null, refresh = null, generation = 0;
  async function request(path, { method = "GET", body, token, extra = {} } = {}) {
    if (!configured) throw Error("Cloud not configured");
    const response = await fetch(base + path, {
      method, cache: "no-store", credentials: "omit", redirect: "error",
      headers: { apikey: key, ...(token ? {Authorization: "Bearer " + token} : {}),
        ...(body === undefined ? {} : {"Content-Type":"application/json"}), ...extra },
      ...(body === undefined ? {} : {body: JSON.stringify(body)}),
      signal: AbortSignal.timeout(15000)
    });
    if (!response.ok) throw Error("Cloud request failed (" + response.status + ")");
    const text = await response.text();
    return text ? JSON.parse(text) : null;
  }
  function accept(data, epoch) {
    if (generation !== epoch || !data?.user?.id || !data.access_token || !data.refresh_token) throw Error("Session unavailable");
    auth = { user: data.user, access: data.access_token, refresh: data.refresh_token,
      expires: Date.now() + Number(data.expires_in || 3600) * 1000 };
    return auth.user;
  }
  async function login(email, password) {
    const epoch = ++generation;
    return accept(await request("/auth/v1/token?grant_type=password", {method:"POST",body:{email,password}}), epoch);
  }
  async function signup(email, password) {
    await request("/auth/v1/signup", {method:"POST",body:{email,password}});
  }
  async function token() {
    if (!auth) throw Error("Sign in required");
    if (auth.expires > Date.now() + 60000) return auth.access;
    if (!refresh) {
      const epoch = generation;
      refresh = request("/auth/v1/token?grant_type=refresh_token", {method:"POST",body:{refresh_token:auth.refresh}})
        .then(data => { accept(data,epoch); return auth.access; }).finally(() => { refresh = null; });
    }
    return refresh;
  }
  async function logout() {
    const access = auth?.access;
    generation++; auth = null;
    if (access) try { await request("/auth/v1/logout?scope=local",{method:"POST",token:access}); } catch { /* memory session always cleared */ }
  }
  async function events(owner) {
    if (owner !== auth?.user.id) throw Error("Account changed");
    const result = [];
    for (let offset=0;;offset+=500) {
      const access = await token();
      if (owner !== auth?.user.id) throw Error("Account changed");
      const rows = await request("/rest/v1/hemocount_events?select=record_id,kind,target_count,counts&order=record_id.asc,kind.asc&limit=500&offset="+offset,{token:access});
      if (!Array.isArray(rows)) throw Error("Invalid response");
      result.push(...rows);
      if (rows.length < 500) return result;
    }
  }
  async function push(owner, rows) {
    if (owner !== auth?.user.id) throw Error("Account changed");
    const access = await token();
    if (owner !== auth?.user.id) throw Error("Account changed");
    await request("/rest/v1/hemocount_events?on_conflict=owner_id,record_id,kind",{
      method:"POST", token:access, body:rows.map(row=>({...row,owner_id:owner})),
      extra:{Prefer:"resolution=ignore-duplicates,return=minimal"}
    });
  }
  async function updateProfile(owner,name) {
    const epoch=generation;
    if(owner!==auth?.user.id)throw Error("Account changed");
    const access=await token();
    if(epoch!==generation||owner!==auth?.user.id)throw Error("Account changed");
    const user=await request("/auth/v1/user",{method:"PUT",token:access,body:{data:{hemocount_display_name:String(name).slice(0,100)}}});
    if(epoch!==generation||owner!==auth?.user.id||user?.id!==owner)throw Error("Account changed");
    auth.user=user;
    return user;
  }
  return {configured,login,signup,logout,events,push,updateProfile};
})();

