import { addPageAttribute } from "../utils/search";
import { dataDecisionOptions } from "./options/data-decision";
import { dataDevelopmentOptions } from "./options/data-development";
import { dataForecastingOptions } from "./options/data-forecasting";
import { dataSpatialOptions } from "./options/data-spatial";

const dataOptions = [
    ...addPageAttribute(dataDecisionOptions, "data-decision"),
    ...addPageAttribute(dataDevelopmentOptions, "data-development"),
    ...addPageAttribute(dataForecastingOptions, "data-forecasting"),
    ...addPageAttribute(dataSpatialOptions, "data-spatial"),
  ];

export default dataOptions;