export class APIResponse {
  constructor(res, statusCode, success, message, data = {}) {
    this.res = res;
    this.statusCode = statusCode;
    this.success = success;
    this.message = message;
    this.data = data;
    
    this.send();
  }
  
  send() {
    this.res.status(this.statusCode).json({
      success: this.success,
      message: this.message,
      data: this.data
    });
  }
}

