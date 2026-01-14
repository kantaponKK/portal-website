"use client";
import { GRID_LAYOUT } from "@/lib/page-setting";
import ApiBox, {
  ApiBoxInterface,
  ApiBoxSortInterface,
} from "@/ui/pages/request-data/api-box";
import { Grid2 } from "@mui/material";
import React, { useEffect } from "react";
import SearchFilter from "@/ui/components/search-filter/search-filter";
import SearchComponent from "@/ui/components/page-layout/search-component";
import { useApiDataLog } from "@/lib/hooks/use-user-api-data";
import { useLocale } from "next-intl";

const languageMap: {
  en: Record<string, string>;
  th: Record<string, string>;
} = {
  en: {
    ข้อมูลที่ถูกเรียกใช้งานบ่อยครั้ง: "Frequently requested data",
    ข้อมูลการเป็นสมาชิกกองทุนพัฒนาบทบาทสตรี:
      "Membership Information of The Thai Women Empowerment Funds",
    "ข้อมูลการเป็นผู้ประกอบการ OTOP": "OTOP Entrepreneurship information",
    "ข้อมูลสมาชิกที่ตกเกณฑ์รายได้ จปฐ.":
      "Member information that falls outside the BMN income criteria",
    "ข้อมูลรายละเอียดผู้ประกอบการ OTOP":
      "OTOP entrepreneur details information",
    "ข้อมูลรายละเอียดผลิตภัณฑ์ของผู้ประกอบการ OTOP":
      "OTOP Product Details Information",
    อัพเดตล่าสุด: "Latest Update",
    ดูรายละเอียด: "More Details",
    ศูนย์สารสนเทศเพื่อการพัฒนา: "CDD IT Center",
    การจัดเก็บข้อมูลความจำเป็นพื้นฐาน:
      "Basic Minimum Needs (BMN) Data Collection information",
    โครงการตำบลสารสนเทศเพื่อการพัฒนาคุณภาพชีวิต:
      "IT of Sub-District for Improving quality of life",
    สำนักส่งเสริมภูมิปัญญาท้องถิ่นและวิสาหกิจชุมชน:
      "Bureau of Local Wisdom and Community Enterprise Promotion",
    "ทะเบียนผู้ประกอบการ OTOP": "OTOP Entrepreneur Registration",
    การคัดเลือกสุดยอดหนึ่งตำบลหนึ่งผลิตภัณฑ์ไทย: "The Best OTOP Selection",
    สำนักงานกองทุนพัฒนาบทบาทสตรี: "The Thai Women Empowerment Funds",
    เงินทุนหมุนเวียนกองทุนพัฒนาบทบาทสตรี:
      "Working Capital of The Thai Women Empowerment Funds",
    สำนักพัฒนาทุนและองค์กรการเงินชุมชน:
      "Bureau of Community Capital and Fund Organization Development",
    จำนวนกองทุนแม่ของแผ่นดิน: "Number of Kongtunmee Funds",
    จำนวนเงินกองทุนของกองทุนแม่ของแผ่นดิน: "Fund Amount of Kongtunmee Funds",
    จำนวนกลุ่มออมทรัพย์เพื่อการผลิต:
      "Number of Savings Group for Production/Manufacturer",
    จำนวนการกู้ยืมกลุ่มออมทรัพย์เพื่อการผลิต:
      "Number of loans from The Savings Groups for Production",
    โครงการกองทุนแก้ไขปัญหาความยากจน: "Poverty Alleviation Fund Project",
    สำนักเสริมสร้างความเข้มแข็งชุมชน: "Bureau of Community Empowerment",
    "จำนวนแผนตำบลกับองค์การปกครองส่วนท้องถิ่นรูปแบบ 3":
      "Number of sub-District and Local Government Organization (Type 3)",
    รายรายละเอียดมาตรฐานงานชุมชนขององค์กรชุมชนและเครือข่ายองค์กรชุมชน:
      "Community Standards for Community Organizations and Networks",
    สถาบันการพัฒนาชุมชน: "Community Development Institute",
    โครงการผู้นำการเปลี่ยนแปลง: "Change Leadership Program",
    ย้อนกลับ: "Back",
    "รายละเอียด API": "API Information",
    ดาวน์โหลดข้อมูล: "Download Data",
    "การพัฒนา.........": "Development.........",
    ตัวอย่างข้อมูล: "Sample Data",
    จำนวนกลุ่มอาชีพสัมมาชีพชุมชน:
      "Number of occupational groups in community enterprises",
    ความสามารถของผู้นำชุมชน: "Leadership capability of community leaders",
  },

  th: {
    "Frequently requested data": "ข้อมูลที่ถูกเรียกใช้งานบ่อยครั้ง",
    "Membership Information of The Thai Women Empowerment Funds":
      "ข้อมูลการเป็นสมาชิกกองทุนพัฒนาบทบาทสตรี",
    "OTOP Entrepreneurship information": "ข้อมูลการเป็นผู้ประกอบการ OTOP",
    "Member information that falls outside the BMN income criteria":
      "ข้อมูลสมาชิกที่ตกเกณฑ์รายได้ จปฐ.",
    "OTOP entrepreneur details information":
      "ข้อมูลรายละเอียดผู้ประกอบการ OTOP",
    "OTOP Product Details Information":
      "ข้อมูลรายละเอียดผลิตภัณฑ์ของผู้ประกอบการ OTOP",
    "Latest Update": "อัพเดตล่าสุด",
    "More Details": "ดูรายละเอียด",
    "CDD IT Center": "ศูนย์สารสนเทศเพื่อการพัฒนา",
    "Basic Minimum Needs (BMN) Data Collection information":
      "การจัดเก็บข้อมูลความจำเป็นพื้นฐาน",
    "IT of Sub-District for Improving quality of life":
      "โครงการตำบลสารสนเทศเพื่อการพัฒนาคุณภาพชีวิต",
    "Bureau of Local Wisdom and Community Enterprise Promotion":
      "สำนักส่งเสริมภูมิปัญญาท้องถิ่นและวิสาหกิจชุมชน",
    "OTOP Entrepreneur Registration": "ทะเบียนผู้ประกอบการ OTOP",
    "The Best OTOP Selection": "การคัดเลือกสุดยอดหนึ่งตำบลหนึ่งผลิตภัณฑ์ไทย",
    "The Thai Women Empowerment Funds": "สำนักงานกองทุนพัฒนาบทบาทสตรี",
    "Working Capital of The Thai Women Empowerment Funds":
      "เงินทุนหมุนเวียนกองทุนพัฒนาบทบาทสตรี",
    "Bureau of Community Capital and Fund Organization Development":
      "สำนักพัฒนาทุนและองค์กรการเงินชุมชน",
    "Number of Kongtunmee Funds": "จำนวนกองทุนแม่ของแผ่นดิน",
    "Fund Amount of Kongtunmee Funds": "จำนวนเงินกองทุนของกองทุนแม่ของแผ่นดิน",
    "Number of Savings Group for Production/Manufacturer":
      "จำนวนกลุ่มออมทรัพย์เพื่อการผลิต",
    "Number of loans from The Savings Groups for Production":
      "จำนวนการกู้ยืมกลุ่มออมทรัพย์เพื่อการผลิต",
    "Poverty Alleviation Fund Project": "โครงการกองทุนแก้ไขปัญหาความยากจน",
    "Bureau of Community Empowerment": "สำนักเสริมสร้างความเข้มแข็งชุมชน",
    "Number of sub-District and Local Government Organization (Type 3)":
      "จำนวนแผนตำบลกับองค์การปกครองส่วนท้องถิ่นรูปแบบ 3",
    "Community Standards for Community Organizations and Networks":
      "รายรายละเอียดมาตรฐานงานชุมชนขององค์กรชุมชนและเครือข่ายองค์กรชุมชน",
    "Community Development Institute": "สถาบันการพัฒนาชุมชน",
    "Change Leadership Program": "โครงการผู้นำการเปลี่ยนแปลง",
    Back: "ย้อนกลับ",
    "API Information": "รายละเอียด API",
    "Download Data": "ดาวน์โหลดข้อมูล",
    "Development.........": "การพัฒนา.........",
    "Sample Data": "ตัวอย่างข้อมูล",
    "Number of occupational groups in community enterprises":
      "จำนวนกลุ่มอาชีพสัมมาชีพชุมชน",
    "Leadership capability of community leaders": "ความสามารถของผู้นำชุมชน",
  },
};

export default function RequestData() {
  const [dataSortArrValue, setDataSortArr] = React.useState<
    ApiBoxSortInterface[]
  >([]);
  const [dataSortArrDefaultValue, setDataSortArrDefault] = React.useState<
    ApiBoxSortInterface[]
  >([]);
  const [positionValue, setPosition] = React.useState<"start" | "end">("end");
  const locale: "th" | "en" = useLocale() as "th" | "en";

  function convertAPIData(
    apiData: ApiBoxInterface[],
    locale: keyof typeof languageMap
  ): ApiBoxInterface[] {
    return apiData.map((data) => {
      if (languageMap[locale].hasOwnProperty(data.title)) {
        data.title = languageMap[locale][data.title];
      }
      //TODO
      // data.content = data.content.map((content_data: string) => {
      //     const trimmedContent = content_data.trim(); // Remove extra spaces
      //     return languageMap[locale].hasOwnProperty(trimmedContent)
      //         ? languageMap[locale][trimmedContent]
      //         : content_data;
      // });

      return data;
    });
  }

  // useEffect(() => {
  //   setDataSortArr(convertAPIData(apiBocdata, locale));
  // }, []);

  const { fetchApiData } = useApiDataLog({
    autoFetch: false,
  });

  function searchFuction(query: string) {
    const result = dataSortArrDefaultValue.filter((arr) =>
      arr.category.includes(query.toLowerCase())
    );

    const encodedURLWords = dataSortArrDefaultValue.map((word) =>
      encodeURIComponent(word.category)
    );
    const encodedURLQuery = encodeURIComponent(query);

    const resultEncode = encodedURLWords.filter((arr) =>
      arr.includes(encodedURLQuery)
    );
    
    if (resultEncode.length > 0) {
    }

    setDataSortArr(result);
    if (result.length > 0) {
      setPosition("end");
    }
    if (query === "") {
      setPosition("end");
    } else {
      setPosition("start");
    }
  }

  async function getRequestData() {
    const res = await fetchApiData();
    console.log(res);
    const data = res.apiData;
    if (data) {
      const tempData: ApiBoxInterface[] = [];
      data.map((row: DataRequestData, index: number) => {
        if (row) {
          tempData.push({
            id: row.id ? row.id : "-",
            title: row.topic ? row.topic : "-",
            content: row.description ? row.description : "-",
            updated_date: new Date(row.updated_at ? row.updated_at : "-"),
            url_link: row.url ? row.url : "-",
            category: row.category ? row.category : "-",
            color: apiBocdataColor[index % 5].color,
          });
        }
      });

      const buildArr = tempData.map((item) => item.category);
      const uniqueArray = buildArr.filter(function (item, pos) {
        return buildArr.indexOf(item) == pos;
      });

      const uniqueTempData: ApiBoxSortInterface[] = [];

      uniqueArray.map((category: string, index: number) => {
        let contentArr: string[] = [];
        let tempSortData: ApiBoxInterface[] = [];
        data.map((row: DataRequestData) => {
          if (row.category === category) {
            contentArr.push(`${row.topic}`);
            tempSortData.push({
              id: row.id ? row.id : "-",
              title: row.topic ? row.topic : "-",
              content: row.description ? row.description : "-",
              updated_date: new Date(row.updated_at ? row.updated_at : "-"),
              url_link: row.url ? row.url : "-",
              category: row.category ? row.category : "-",
              color: apiBocdataColor[index % 5].color,
            });
          }
        });
        uniqueTempData.push({
          id: tempSortData[0].id,
          title: category,
          content: contentArr,
          updated_date: tempSortData[0].updated_date,
          url_link: tempSortData[0].url_link,
          category: category ? category : "-",
          color: apiBocdataColor[index % 5].color,
        });
      });
      setDataSortArrDefault(uniqueTempData);
      setDataSortArr(uniqueTempData);
    } else {
      setDataSortArrDefault([]);
      setDataSortArr([]);
    }
  }
  useEffect(() => {
    getRequestData();
  }, []);

  return (
    <div>
      <Grid2
        key={`RequestData_Grid2_search_box`}
        container
        direction={"column"}
        justifyContent={"center"}
        alignItems={"center"}
        gap={2}
      >
        <SearchComponent onClick={searchFuction} />

        <Grid2
          key={`RequestData_Grid2`}
          container
          direction={"column"}
          justifyContent={"center"}
          alignItems={"center"}
          sx={{
            py: 2,
            // px: {
            //   xs: "16.7%",
            //   sm: "16.7%",
            //   md: "16.7%",
            //   lg: "20%",
            //   xl: 0,
            // },
          }}
        >
          {/* <BorderGrid /> */}
          <Grid2
            key={`apiBocdata_Grid2`}
            // size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}
            size={{ xs: 12 }}
            container
            // justifyContent={positionValue}
            alignItems={"start"}
            justifyContent={"center"}
            // width={"100%"}
            spacing={GRID_LAYOUT.columnSpacing}
            sx={{}}
          >
            {dataSortArrValue.map((dataArr, index) => (
              <Grid2
                key={`size_Grid2_${index}`}
                sx={{ minWidth: "292px" }}
                size={{ xs: 12, sm: 6, md: 4, lg: 3, xl: 3 }}
              >
                <ApiBox
                  key={index}
                  index={index}
                  title={dataArr.title}
                  content={dataArr.content}
                  updated_date={dataArr.updated_date}
                  url_link={dataArr.url_link}
                  category={dataArr.category}
                  color={dataArr.color}
                />
              </Grid2>
            ))}
          </Grid2>
        </Grid2>
      </Grid2>
    </div>
  );
}

interface ApiBoxInterfaceColor {
  color: string;
}
const apiBocdataColor: ApiBoxInterfaceColor[] = [
  {
    color: "#C374A4",
  },
  {
    color: "#A0A2FF",
  },
  {
    color: "#5A66FF",
  },
  {
    color: "#9278FF",
  },
  {
    color: "#5A66FF",
  },
];

interface DataRequestData {
  id: string;
  category: string;
  topic: string;
  description: string;
  url: string;
  created_at: Date;
  updated_at: Date;
}
