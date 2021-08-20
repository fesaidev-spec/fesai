import { environment } from "src/environments/environment";
import { uuid } from "./uuid.utils";

export default class {

    static encoded(value: string, name?: string) {
        return typeof name === 'undefined' ? btoa(uuid.long() + "," + value) : btoa(value + "," + name + "," + uuid.short());
    }

    static avatarDecoded(value: string): string {
        return environment.videosAPI + atob(value).split(',')[1];;
    }

    static videoDecoded(value: string): any  {
        const filename = atob(value).split(',')[0];
        const sinalName = atob(value).split(',')[1];
        const base64 = atob(value).split(',')[2];
        return { id: environment.videosAPI + filename, name: sinalName, cod: base64 }
    }

    static isBase64Matcher(value: string) {
        const base64Matcher = new RegExp("^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=|[A-Za-z0-9+/]{4})$");
        return base64Matcher.test(value);

    }
    
}