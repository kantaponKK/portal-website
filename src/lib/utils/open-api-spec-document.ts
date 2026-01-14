
export interface DynamicObject {
    [key: string]: string | number | boolean | undefined | null;
}
export function bodyConvertOpenApiData(response: any): bodyInterface[] {


    const bodyArray: bodyInterface[] = [];
    const keys1 = Object.keys(response);
    if (response[keys1[0]] !== 'undefined') {
        // console.log(
        //     'keys1------------------------'
        // )
        // console.log(keys1)

        for (let i = 0; i < keys1.length; i++) {
            // console.log(
            //     'keys2------------------------'
            // )
            if (response[keys1[i]] !== 'undefined') {
                const keys2 = response[keys1[i]]

                bodyArray.push(appendAndMapJson(keys2, keys1[i], i))


                // for (let j = 0; j < keys2.length; j++) {
                //     const keys3: DynamicObject = keys2[j]
                //     console.log(
                //         'keys3------------------------'
                //     )
                //     console.log(keys3)
                //     for (let k = 0; k < Object.keys(keys3).length; k++) {

                //         console.log(Object.keys(keys3)[k], keys3[Object.keys(keys3)[k]])
                //     }
                // }
            }


        }

    }
    // console.log(bodyArray)

    return bodyArray;

}


function appendAndMapJson(input: bodyWithoutNameInterface, key: string, index: number) {
    return {
        fieldName: key,
        ...input,
        id: `${index}`,
    };
}

// export interface bodyInterface {
//     id: string,
//     fieldName: string,
//     type: string,
//     description: string,
// }

export interface bodyInterface {
    id: string
    fieldName: string
    type: string,
    description: string,
}
export interface bodyWithoutNameInterface {
    type: string,
    description: string,
}

export interface headerInterface {
    id: string,
    key: string,
    value: string,
    description: string
}

export interface parameterInterface {
    id: string,
    parameter: string,
    type: string,
    description: string,
}



export interface errorInterface {
    id: string,
    result: string,
    type: string,
    description: string,
}

const tempHeader: headerInterface[] = [
    {
        id: "1",
        key: "Content-Type",
        value: "application/x-www-form-urlencoded",
        description: "รูปแบบของค่าที่ส่งกลับมาจาก Server",
    },
    {
        id: "2",
        key: "Authorization	",
        value: "Token Key",
        description: "Token Key ที่ได้จากการ Login API",
    },
];

const tempPara: parameterInterface[] = [
    {
        id: "1",
        parameter: "endpoint",
        type: "ชื่อ Endpoint",
        description: "pivot_age",
    },
    {
        id: "2",
        parameter: "page",
        type: "ตัวเลข",
        description: "เลขหน้า",
    },
    {
        id: "3",
        parameter: "limit",
        type: "ตัวเลข",
        description: "จำนวนรายการต่อหน้า",
    },
    {
        id: "4",
        parameter: "per_status",
        type: "smallint",
        description: "สถานะบุคลากร",
    },
    {
        id: "5",
        parameter: "pertype_id",
        type: "int",
        description: "ประเภทบุคลากร",
    },
    {
        id: "6",
        parameter: "levelname_th",
        type: "varchar",
        description: "ชื่อระดับตำแหน่ง",
    },
];

const tempSuccess = [
    {
        id: "1",
        result: "data",
        type: "Text encrypt data",
        description:
            "*ข้อมูลที่ถูกเข้ารหัส วิธีการถอดรหัส กรุณาติดต่อ สำนักงาน ก.พ.",
    },
    {
        id: "2",
        result: "caption",
        type: "Array",
        description:
            "คำอธิบายข้อมูล",
    },
    {
        id: "3",
        result: "datatype",
        type: "Array",
        description:
            "ประเภทของข้อมูล",
    },
    {
        id: "4",
        result: "limit",
        type: "Int",
        description:
            "จำกัดจำนวนแถว",
    },
    {
        id: "5",
        result: "page",
        type: "Int",
        description:
            "หน้าปัจจุบัน",
    },
    {
        id: "6",
        result: "page",
        type: "Int",
        description:
            "หน้าต่อไป",
    },
    {
        id: "7",
        result: "totalPage",
        type: "Int",
        description:
            "จำนวนหน้าทั้งหมด",
    },
    {
        id: "8",
        result: "totalRow",
        type: "Int",
        description:
            "จำนวนแถวทั้งหมด",
    },
];

const tempBody: bodyInterface[] = [
    {
        id: "1",
        fieldName: "per_status",
        type: "smallint",
        description: "สถานะบุคลากร",
    },
    {
        id: "2",
        fieldName: "per_status_name",
        type: "varchar",
        description: "ชื่อสถานะบุคลากร",
    },
    {
        id: "3",
        fieldName: "pertype_id",
        type: "int",
        description: "ประเภทบุคลากร",
    },
    {
        id: "4",
        fieldName: "per_id",
        type: "bigint",
        description: "รหัสบุคลากร",
    },
    {
        id: "5",
        fieldName: "per_cardno",
        type: "char",
        description: "เลขบัตรประจำตัวประชาชน",
    },
    {
        id: "6",
        fieldName: "fullname",
        type: "varchar",
        description: "ชื่อ-นามสกุลเต็ม",
    },
    {
        id: "7",
        fieldName: "pos_no",
        type: "smallint",
        description: "สถานะบุคลากร",
    },
    {
        id: "8",
        fieldName: "per_status",
        type: "varchar",
        description: "เลขที่ตำแหน่ง",
    },
    {
        id: "9",
        fieldName: "pos_no_name",
        type: "varchar",
        description: "ชื่อเลขที่ตำแหน่ง",
    },
    {
        id: "10",
        fieldName: "linename_th",
        type: "varchar",
        description: "ชื่อตำแหน่งในสายงาน",
    },

    {
        id: "11",
        fieldName: "levelname_th",
        type: "varchar",
        description: "ชื่อระดับตำแหน่ง",
    },

    {
        id: "12",
        fieldName: "positiontype_id",
        type: "int",
        description: "รหัสประเภทตำแหน่ง",
    },
    {
        id: "13",
        fieldName: "positiontype_th",
        type: "varchar",
        description: "ประเภทตำแหน่ง",
    },
    {
        id: "14",
        fieldName: "mposition",
        type: "varchar",
        description: "ตำแหน่งทางการบริหาร",
    },
    {
        id: "15",
        fieldName: "organize_id	",
        type: "bigint",
        description: "รหัสหน่วยงาน",
    },

    {
        id: "16",
        fieldName: "organize_th",
        type: "varchar",
        description: "ชื่อหน่วยงาน",
    },


    {
        id: "17",
        fieldName: "department_id",
        type: "bigint",
        description: "รหัสหน่วยงานระดับกรม",
    },
    {
        id: "18",
        fieldName: "department",
        type: "varchar",
        description: "หน่วยงาน",
    },
    {
        id: "19",
        fieldName: "division_id	",
        type: "bigint",
        description: "รหัสสำนัก/กอง",
    },

    {
        id: "20",
        fieldName: "division",
        type: "varchar",
        description: "สำนัก/กอง",
    },
    {
        id: "21",
        fieldName: "subdiv1",
        type: "varchar",
        description: "ต่ำกว่าสำนัก/กอง 1 ระดับ",
    },
    {
        id: "22",
        fieldName: "age",
        type: "varchar",
        description: "อายุ",
    },
    {
        id: "23",
        fieldName: "per_gender",
        type: "tinyint",
        description: "เพศ",
    },
];

const tempError: errorInterface[] = [
    {
        id: "1",
        result: "status",
        type: "boolean",
        description: "จริงหรือเท็จ",
    },
    {
        id: "2",
        result: "result",
        type: "boolean",
        description: "จริงหรือเท็จ",
    },
    {
        id: "3",
        result: "message",
        type: "Text",
        description: "ข้อความ",
    },
];

export interface openApiSpecInterface {
    Header: headerInterface[];
    Parameter: parameterInterface[];
    Success: {
        id: string;
        result: string;
        type: string;
        description: string;
    }[];
    Body: bodyInterface[];
    Entry: bodyInterface[];
}

export const mockResponseResult = {
    Header: tempHeader,
    Parameter: tempPara,
    Success: tempSuccess,
    Body: tempBody,
}

export interface apiOpenInterface {
    apiPropose: string;
    apiSpec: apiSpecInterface;
    description: string;
    schemaName: string;
    source: string;
    sourceGroup: string;
}
export interface apiSpecInterface {
    endpoint: string;
    headers: headerInterface[]
    method: string;
    operationId: string;
    pathParameter: {
        parameterArray: pathParameterInterface[]
    };
    queryParameter: {
        parameterArray: pathParameterInterface[]
    };
    // responseCode: {
    //     code: string;
    // };
    // responseContentType: string;
    // responseData: responseDataInterface;

    response: responseDataInterface[];
    sourceGroup: string;
}
export interface pathParameterInterface {
    description: string;
    name: string;
    required: boolean;
    type: string;
}
export interface entryInterface {
    entry: {
        description: string,
        items: object
    }
}

// export interface responseDataInterface {
//     type: string;
//     properties: any
// }
export interface responseDataInterface {
    responseCode: string;
    responseContentType: string;
    responseSchema: any;
    entry: any
    // properties: any
}