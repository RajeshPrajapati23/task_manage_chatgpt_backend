export class ApiResPonse {
  constructor(staus, msg, data, succ) {
    this.staus = staus;
    this.msg = msg;
    this.data = data;
    this.succ = succ || staus < 400;
  }
}
