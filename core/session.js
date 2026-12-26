export class Session{
  constructor(title='Untitled session'){this.id=Date.now().toString(36);this.title=title;this.createdAt=new Date().toISOString();this.messages=[];}
  add(role,content){this.messages.push({role,content,at:new Date().toISOString()});if(this.title==='Untitled session'&&role==='user')this.title=content.slice(0,48);}
  toJSON(){return {id:this.id,title:this.title,createdAt:this.createdAt,messages:this.messages};}
  static fromJSON(d){const s=new Session(d.title);Object.assign(s,d);return s;}
}
export const serializeSessions=ss=>JSON.stringify(ss.map(s=>s.toJSON()),null,2);
export const parseSessions=t=>JSON.parse(t).map(Session.fromJSON);
