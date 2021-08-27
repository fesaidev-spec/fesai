import { uuid } from "./uuid.utils";
export default class {

    static encoded(value: {name: string, url: string}): string {
        return btoa(value.name + "," + value.url + "," + uuid.short());
    }

    static decoded(value: string): {name: string, url: string} {
        return { name: atob(value).split(',')[0], url: atob(value).split(',')[1]}
    }

    static isBase64Matcher(value: string) {
        const base64Matcher = new RegExp("^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$");
        var base64 = /^([A-Za-z0-9+/]{4})*([A-Za-z0-9+/]{4}|[A-Za-z0-9+/]{3}=|[A-Za-z0-9+/]{2}==)$/;
        const test1 = base64.test(value)
        const test2 = base64Matcher.test(value);
        //console.log(`test1: ${test1}\ntest2: ${test2}`)
        return test2;
    }
}