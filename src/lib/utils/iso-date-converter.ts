import dayjs from 'dayjs';
import customParseFormat from "dayjs/plugin/customParseFormat";
import utc from "dayjs/plugin/utc";
dayjs.extend(customParseFormat)
dayjs.extend(utc)

export function stringDateConverter(input: Date, hadTime?: boolean) {


    const dateObj = new Date(input);

    const month = dateObj.getMonth() + 1;

    const day = dateObj.getDate();
    const year = dateObj.getFullYear();

    const hour = dateObj.getHours().toString();
    const minute = dateObj.getMinutes().toString();
    const second = dateObj.getSeconds().toString();


    let dayString = ''
    let monthString = ''

    if ((month) < 10) {
        monthString = `0${month}`
    } else {
        monthString = `${month}`
    }

    if ((day) < 10) {
        dayString = `0${day}`
    } else {
        dayString = `${day}`
    }

    if (hadTime) {
        return `${dayString}/${monthString}/${year} ${hour.padStart(2, "0")}:${minute.padStart(2, "0")}:${second.padStart(2, "0")}`;
    } else {
        return `${dayString}/${monthString}/${year}`;
    }

}


export function stringYMDConverter(input: Date) {

    const dateObj = new Date(input);
    return dayjs(dateObj).add(1, 'day').utc().format('YYYY-MM-DD')
}

export function stringDateConverterFile(input: Date) {

    const dateObj = new Date(input);
    const month = dateObj.getMonth() + 1;

    const day = dateObj.getDate();
    const year = dateObj.getFullYear();
    const hour = dateObj.getHours().toString();
    const minute = dateObj.getMinutes().toString();
    const second = dateObj.getSeconds().toString();

    let dayString = ''
    let monthString = ''

    if ((month) < 10) {
        monthString = `0${month}`
    } else {
        monthString = `${month}`
    }

    if ((day) < 10) {
        dayString = `0${day}`
    } else {
        dayString = `${day}`
    }

    return `${year}_${monthString}_${dayString}_${hour.padStart(2, "0")}${minute.padStart(2, "0")}${second.padStart(2, "0")}`;

}