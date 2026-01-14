export function dateconverter(dateInput: string) {

  const d: Date = new Date(dateInput);
  const sec = d.getSeconds();
  let secstr: string = `${sec}`
  const min = d.getMinutes();
  let minstr: string = `${min}`
  const hour = d.getHours();
  let hourstr: string = `${hour}`

  if (dateInput === '-') {
    return (
      `-`
    )
  }

  if (sec < 10) {
    secstr = `0${sec}`
  }

  if (min < 10) {
    minstr = `0${min}`
  }

  if (hour < 10) {
    hourstr = `0${hour}`
  }

  if (isNaN(sec) || isNaN(min) || isNaN(hour) ||
    isNaN(d.getDate()) || isNaN(d.getMonth()) || isNaN(d.getFullYear())) {
    return ('-')
  }

  return (
    `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()} ${hourstr}:${minstr}:${secstr}`
  )

}
const monthThai: string[] = [
  "ม.ค.",
  "ก.พ.",
  "มี.ค.",
  "เม.ษ.",
  "พ.ค.",
  "มิ.ย.",
  "ก.ค.",
  "ส.ค.",
  "ก.ย.",
  "ต.ค.",
  "พ.ย.",
  "ธ.ค.",
]
const monthEnglish: string[] = [
  "Jan.",
  "Feb.",
  "Mar.",
  "Apr.",
  "May",
  "Jun.",
  "Jul.",
  "Aug.",
  "Sep.",
  "Oct.",
  "Nov.",
  "Dec.",
];

export function dateConverterWithOutTime(dateInput: string, locale: "th" | "en") {

  const d: Date = new Date(dateInput);

  const day = d.getDate();
  let daystr: string = `${day}`

  const month = d.getMonth() + 1;
  const monthstr: string = locale == "th" ? monthThai[month] : monthEnglish[month];

  if (dateInput === '-') {
    return (
      `-`
    )
  }

  if (day < 10) {
    daystr = `0${day}`
  }

  if (isNaN(d.getDate()) || isNaN(d.getMonth()) || isNaN(d.getFullYear())) {
    return ('-')
  }

  return (
    `${daystr} ${monthstr} ${d.getFullYear()} `
  )

}


export function dateConverterWithOutTimeBBBB(dateInput: string) {

  const d: Date = new Date(dateInput);
  const day = d.getDate();
  let daystr: string = `${day}`

  const month = d.getMonth() + 1;
  let monthstr: string = `${month}`


  if (dateInput === '-') {
    return (
      `-`
    )
  }


  if (day < 10) {
    daystr = `0${day}`
  }

  if (month < 10) {
    monthstr = `0${month}`
  }


  if (
    isNaN(d.getDate()) || isNaN(d.getMonth()) || isNaN(d.getFullYear())) {
    return ('-')
  }

  return (
    `${daystr}/${monthstr}/${d.getFullYear() + 543} `
  )

}

export function dateConverterWithOutTimeYYYY(dateInput: string) {

  const d: Date = new Date(dateInput);

  const day = d.getDate();
  let daystr: string = `${day}`

  const month = d.getMonth() + 1;
  let monthstr: string = `${month}`


  if (dateInput === '-') {
    return (
      `-`
    )
  }

  if (day < 10) {
    daystr = `0${day}`
  }

  if (month < 10) {
    monthstr = `0${month}`
  }


  if (isNaN(d.getDate()) || isNaN(d.getMonth()) || isNaN(d.getFullYear())) {
    return ('-')
  }

  return (
    `${daystr}/${monthstr}/${d.getFullYear()} `
  )

}
