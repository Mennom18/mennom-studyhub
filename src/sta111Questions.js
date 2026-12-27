const questionGroups = [
  // QUESTIONS 1–10: INTRODUCTION TO STATISTICS
  [
    ["What is statistics?", ["The science of collecting, organising, presenting, analysing and interpreting data", "The study of living organisms", "The study of chemical reactions", "The study of historical events"], 0, "Statistics deals with the collection, organisation, presentation, analysis and interpretation of data."],
    ["Descriptive statistics is mainly concerned with:", ["Predicting future events only", "Summarising and presenting data", "Testing chemical substances", "Studying populations without data"], 1, "Descriptive statistics summarises and presents data using tables, graphs and numerical measures."],
    ["A population in statistics refers to:", ["A small group selected for a survey", "Only people living in a country", "The entire group of individuals or items under study", "The people who collect data"], 2, "A population consists of all individuals or observations of interest in a study."],
    ["A sample is:", ["A subset of a population selected for study", "The entire population", "A mathematical formula", "A type of graph"], 0, "A sample is a portion of a population selected for investigation."],
    ["A numerical measure describing a population is called a:", ["Frequency", "Statistic", "Variable", "Parameter"], 3, "A parameter describes a characteristic of an entire population."],
    ["A numerical measure calculated from sample data is called a:", ["Parameter", "Statistic", "Census", "Population"], 1, "A statistic is calculated from sample observations."],
    ["Which of the following is qualitative data?", ["Age", "Height", "Marital status", "Weight"], 2, "Marital status is categorical rather than numerical."],
    ["Which of the following is quantitative data?", ["Religion", "Gender", "Nationality", "Monthly income"], 3, "Monthly income is expressed numerically and can be measured."],
    ["Which variable is discrete?", ["Number of students in a class", "Height of a student", "Weight of a student", "Time taken to complete an examination"], 0, "The number of students is counted in whole numbers."],
    ["Which variable is continuous?", ["Number of cars", "Number of books", "Height of a person", "Number of children"], 2, "Height can take any value within a measurable range."],
  ],

  // QUESTIONS 11–20: TYPES AND SOURCES OF DATA
  [
    ["Nominal measurement is used for data that:", ["Has equal numerical intervals", "Consists of categories without natural order", "Has a true zero", "Can only be measured in kilograms"], 1, "Nominal data classifies observations into categories without ranking them."],
    ["Which measurement scale has an order but not necessarily equal intervals?", ["Nominal", "Ratio", "Ordinal", "Interval"], 2, "Ordinal data can be ranked, but differences between ranks are not necessarily equal."],
    ["Temperature measured in degrees Celsius is an example of which scale?", ["Interval", "Nominal", "Ordinal", "Ratio"], 0, "Celsius has equal intervals but its zero point is not an absolute absence of temperature."],
    ["Weight measured in kilograms is an example of:", ["Nominal scale", "Ordinal scale", "Interval scale", "Ratio scale"], 3, "Weight has equal intervals and a meaningful zero point."],
    ["Data collected directly by a researcher for a particular study is called:", ["Secondary data", "Primary data", "Grouped data", "Historical data"], 1, "Primary data is collected firsthand for the research purpose."],
    ["Which of the following is a source of secondary data?", ["A researcher's direct interview", "A personal observation", "A published government report", "A newly conducted experiment"], 2, "Published reports contain information previously collected by another person or organisation."],
    ["A census involves:", ["Studying every member of a population", "Studying only ten people", "Selecting people by convenience", "Studying only volunteers"], 0, "A census collects information from every member of the defined population."],
    ["A sample survey involves:", ["Examining every item in the population", "Ignoring the population", "Collecting data without a plan", "Collecting information from a selected part of the population"], 3, "A sample survey studies selected members to draw conclusions about a population."],
    ["A sampling frame is:", ["A statistical graph", "A list of population members from which a sample may be selected", "A measure of central tendency", "A method of calculating variance"], 1, "A sampling frame provides the list or source used to select sample units."],
    ["Sampling bias occurs when:", ["Every population member has an equal chance of selection", "Data is properly recorded", "The selection process systematically favours certain members", "The sample is always larger than the population"], 2, "Sampling bias occurs when some members are unfairly overrepresented or underrepresented."],
  ],

  // QUESTIONS 21–30: SAMPLING AND FREQUENCY DISTRIBUTIONS
  [
    ["In simple random sampling:", ["Every population member has an equal chance of selection", "Only the oldest members are selected", "The researcher selects friends", "Every tenth member must be selected"], 0, "Simple random sampling gives each population member an equal selection chance."],
    ["Selecting every fifth person from a list is an example of:", ["Cluster sampling", "Convenience sampling", "Stratified sampling", "Systematic sampling"], 3, "Systematic sampling selects units at regular intervals from an ordered list."],
    ["Dividing a population into groups and sampling from each group is called:", ["Convenience sampling", "Stratified sampling", "Cluster sampling", "Voluntary sampling"], 1, "Stratified sampling divides a population into strata and samples from each stratum."],
    ["In cluster sampling, a researcher typically:", ["Selects only the easiest individuals", "Selects every individual separately", "Selects groups or clusters from the population", "Selects people based on their income"], 2, "Cluster sampling involves selecting naturally occurring groups from a population."],
    ["Convenience sampling selects respondents based mainly on:", ["Ease of access", "Equal probability", "Random numbers", "Geographical stratification"], 0, "Convenience sampling uses individuals who are readily accessible."],
    ["A frequency distribution shows:", ["The average of a dataset only", "The difference between two values", "The relationship between two variables only", "The number of observations falling into each category or class"], 3, "A frequency distribution organises data by showing how often values or classes occur."],
    ["Relative frequency is calculated by:", ["Multiplying the frequency by the total", "Dividing the class frequency by the total frequency", "Subtracting the frequency from the total", "Adding all class limits"], 1, "Relative frequency is the class frequency divided by the total number of observations."],
    ["Cumulative frequency is obtained by:", ["Multiplying frequencies", "Dividing frequencies by class width", "Adding frequencies progressively", "Subtracting the lowest frequency"], 2, "Cumulative frequency is the running total of frequencies."],
    ["A class interval is:", ["A group or range of values in a frequency distribution", "The total number of observations", "The difference between the mean and median", "The highest frequency"], 0, "Class intervals divide numerical data into groups or ranges."],
    ["The midpoint of a class interval is found by:", ["Multiplying its limits", "Subtracting the limits", "Dividing the upper limit by the lower limit", "Adding the lower and upper limits and dividing by two"], 3, "Class midpoint = (lower class limit + upper class limit) / 2."],
  ],

  // QUESTIONS 31–40: DATA PRESENTATION
  [
    ["The class width is generally the:", ["Sum of all class frequencies", "Difference between consecutive class boundaries", "Product of class limits", "Number of classes multiplied by the frequency"], 1, "Class width is the difference between consecutive lower boundaries or the class boundaries of a class."],
    ["Which graph is most suitable for displaying a continuous frequency distribution?", ["Pie chart", "Pictogram", "Histogram", "Simple bar chart"], 2, "A histogram displays grouped continuous data using adjoining rectangles."],
    ["A bar chart is particularly suitable for presenting:", ["Categorical data", "Continuous measurements only", "Cumulative frequencies only", "Standard deviations"], 0, "Bar charts compare frequencies or values across separate categories."],
    ["A pie chart represents data using:", ["Vertical lines", "Frequency curves", "Class boundaries", "Sectors of a circle"], 3, "A pie chart divides a circle into sectors representing proportions of a whole."],
    ["An ogive is a graph of:", ["Simple frequencies only", "Cumulative frequencies", "Class midpoints only", "Individual observations in their original order"], 1, "An ogive displays cumulative frequency against class boundaries."],
    ["A frequency polygon is commonly constructed by joining points plotted at:", ["The class boundaries", "The lower limits only", "The class midpoints", "The cumulative frequencies only"], 2, "Frequency polygon points are plotted at class midpoints against their frequencies."],
    ["A stem-and-leaf plot is useful because it:", ["Displays the distribution while retaining individual data values", "Removes all original observations", "Shows only percentages", "Can only represent categorical data"], 0, "A stem-and-leaf plot summarises the distribution while preserving the original values."],
    ["A dot plot represents observations using:", ["Rectangles", "Sectors", "Curved lines only", "Dots above a number line"], 3, "Each dot represents an observation at its corresponding value."],
    ["The main purpose of a statistical table is to:", ["Increase the size of a dataset", "Present data systematically for easy understanding", "Change qualitative data into continuous data", "Remove all variation"], 1, "Tables organise information into rows and columns for clear comparison."],
    ["Raw data refers to data that:", ["Has already been converted into percentages", "Has been arranged into class intervals", "Has not yet been processed or organised", "Contains only averages"], 2, "Raw data is collected in its original form before statistical organisation."],
  ],

  // QUESTIONS 41–50: MEASURES OF CENTRAL TENDENCY
  [
    ["Find the arithmetic mean of 2, 4, 6 and 8.", ["5", "4", "6", "8"], 0, "Mean = (2 + 4 + 6 + 8) / 4 = 5."],
    ["Find the median of 3, 5, 7, 9 and 11.", ["5", "7", "9", "11"], 1, "The middle value of the ordered observations is 7."],
    ["Find the mode of 2, 3, 3, 4, 5.", ["2", "4", "5", "3"], 3, "The mode is the value occurring most frequently, which is 3."],
    ["Which measure of central tendency is most affected by extreme values?", ["Median", "Mode", "Arithmetic mean", "Quartile"], 2, "The arithmetic mean uses every observation and is sensitive to unusually large or small values."],
    ["A weighted mean is appropriate when:", ["All observations must have equal importance", "Different observations have different levels of importance", "There are no numerical observations", "The dataset contains only one value"], 1, "A weighted mean assigns different weights to observations according to their importance."],
    ["The geometric mean is particularly useful when dealing with:", ["Categorical labels", "Simple frequencies only", "Class boundaries", "Multiplicative growth rates and ratios"], 3, "The geometric mean is useful for averaging multiplicative changes, ratios and growth rates."],
    ["The harmonic mean is especially suitable for averaging:", ["Rates such as speeds over equal distances", "Names of students", "Nominal categories", "Class frequencies"], 0, "The harmonic mean is useful for averaging rates and ratios, such as speeds over equal distances."],
    ["Find the mean of 5, 10 and 15.", ["5", "15", "10", "20"], 2, "Mean = (5 + 10 + 15) / 3 = 10."],
    ["Find the median of 2, 4, 6 and 8.", ["2", "4", "5", "6"], 2, "For four observations, the median is the average of the two middle values: (4 + 6) / 2 = 5."],
    ["A dataset with two values occurring equally often and more frequently than all others is described as:", ["Uniform", "Bimodal", "Negatively skewed", "Symmetrical"], 1, "A bimodal distribution has two modes."],
  ],

  // QUESTIONS 51–60: MEASURES OF DISPERSION AND SHAPE
  [
    ["The range of a dataset is calculated as:", ["Maximum value minus minimum value", "Maximum value plus minimum value", "Mean divided by the median", "Median minus mode"], 0, "Range = highest observation − lowest observation."],
    ["Variance measures:", ["The central value only", "The number of observations", "The spread of observations around the mean using squared deviations", "The most frequent observation"], 2, "Variance is based on the average squared deviation from the mean."],
    ["Standard deviation is the:", ["Square of the mean", "Square root of the variance", "Difference between the median and mode", "Sum of all observations"], 1, "Standard deviation is the positive square root of variance."],
    ["The coefficient of variation is usually expressed as:", ["A frequency", "A class interval", "A raw observation", "A percentage"], 3, "The coefficient of variation is commonly expressed as a percentage."],
    ["The interquartile range is calculated as:", ["Q3 − Q1", "Q1 + Q3", "Q2 − Q1", "Maximum − minimum"], 0, "The interquartile range is the third quartile minus the first quartile."],
    ["Which measure of dispersion is least affected by extreme values?", ["Range", "Variance", "Interquartile range", "Standard deviation"], 2, "The interquartile range focuses on the middle half of the data and is relatively resistant to extreme observations."],
    ["A quartile divides an ordered dataset into:", ["Two equal parts", "Four equal parts", "Five equal parts", "Ten equal parts"], 1, "Quartiles divide an ordered dataset into four parts."],
    ["The second quartile (Q2) is equivalent to the:", ["Mode", "Range", "First quartile", "Median"], 3, "Q2 is the 50th percentile, which is the median."],
    ["A percentile divides an ordered dataset into:", ["One hundred equal parts", "Four equal parts", "Ten equal parts", "Two equal parts"], 0, "Percentiles divide a distribution into 100 equal parts."],
    ["An observation that lies unusually far from most other observations is called:", ["A class midpoint", "A parameter", "An outlier", "A frequency"], 2, "An outlier is an observation that is unusually distant from the general pattern of the data."],
  ],

  // QUESTIONS 61–70: SKEWNESS AND GROUPED DATA
  [
    ["Skewness describes the:", ["Number of classes in a table", "Asymmetry of a distribution", "Total number of observations", "Size of a sample"], 1, "Skewness describes the degree and direction of asymmetry in a distribution."],
    ["A perfectly symmetrical distribution has:", ["No observations", "Two modes in every case", "No median", "Equal-shaped sides around its centre"], 3, "A symmetrical distribution has matching shapes on either side of its centre."],
    ["A positively skewed distribution has a longer tail towards the:", ["Right", "Left", "Centre", "Bottom"], 0, "Positive skewness means the distribution has a longer right-hand tail."],
    ["A negatively skewed distribution has a longer tail towards the:", ["Right", "Centre", "Left", "Top"], 2, "Negative skewness means the distribution has a longer left-hand tail."],
    ["A distribution with one clearly identifiable peak is called:", ["Bimodal", "Unimodal", "Uniform", "Negatively skewed"], 1, "Unimodal means that a distribution has one mode or peak."],
    ["For grouped data, the mean is commonly estimated using:", ["Only the highest class limit", "Only the lowest class limit", "The cumulative frequency alone", "Class midpoints and their frequencies"], 3, "The grouped mean is calculated using the sum of frequency multiplied by midpoint divided by total frequency."],
    ["In a grouped frequency distribution, the median class is the class containing the:", ["Middle observation", "Highest observation", "Lowest observation", "Most frequent observation in every case"], 0, "The median class contains the observation corresponding to the middle position."],
    ["The modal class is the class with the:", ["Smallest class width", "Lowest midpoint", "Highest frequency", "Lowest cumulative frequency"], 2, "The modal class is the class interval with the greatest frequency."],
    ["Class boundaries are used mainly to:", ["Change the sample size", "Remove gaps between adjoining class intervals", "Calculate the mode only", "Determine the population size"], 1, "Class boundaries make adjoining intervals continuous, removing gaps between class limits."],
    ["For a class interval of 10–19 with whole-number observations, the lower class boundary is:", ["10.5", "19.5", "11.0", "9.5"], 3, "The lower boundary is 9.5, obtained by subtracting 0.5 from the lower class limit."],
  ],

  // QUESTIONS 71–80: VARIANCE, STANDARD DEVIATION AND Z-SCORES
  [
    ["For a population of N observations, population variance is calculated by dividing the sum of squared deviations by:", ["N", "N − 1", "N + 1", "The mean"], 0, "Population variance divides the sum of squared deviations by the population size N."],
    ["For a sample, the commonly used unbiased estimate of population variance divides by:", ["N", "N + 1", "n − 1", "The sample mean"], 2, "Sample variance commonly uses n − 1 degrees of freedom in the denominator."],
    ["If the variance of a dataset is 25, its standard deviation is:", ["25", "5", "10", "625"], 1, "Standard deviation = square root of 25 = 5."],
    ["If every observation in a dataset is identical, its variance is:", ["1", "The mean", "The maximum value", "0"], 3, "There is no variation when every observation is identical, so variance is zero."],
    ["Variance is expressed in:", ["Squared units of the original variable", "The same units as the original variable", "Percentages only", "No units under any circumstances"], 0, "Variance uses squared deviations, so its units are the square of the original measurement units."],
    ["Standard deviation is expressed in:", ["Squared units", "Percentages only", "The same units as the original variable", "Class intervals"], 2, "Taking the square root of variance returns the measurement to the original units."],
    ["The coefficient of variation is useful for:", ["Finding the median", "Comparing relative variability between datasets", "Counting observations", "Identifying nominal categories"], 1, "The coefficient of variation compares variability relative to the mean."],
    ["A z-score indicates:", ["The total number of observations", "The class width", "The most frequent value", "How many standard deviations an observation is from the mean"], 3, "A z-score measures the distance from the mean in standard deviation units."],
    ["If an observation equals the mean, its z-score is:", ["0", "1", "-1", "100"], 0, "An observation equal to the mean has zero deviation and therefore a z-score of zero."],
    ["A positive z-score indicates that an observation is:", ["Below the minimum", "Equal to the median in every case", "Above the mean", "Below the mean"], 2, "A positive z-score means the observation is above the mean."],
  ],

  // QUESTIONS 81–90: POSITIONAL MEASURES AND BOXPLOTS
  [
    ["A negative z-score indicates that an observation is:", ["Above the mean", "Below the mean", "Equal to the mean", "Always an outlier"], 1, "A negative z-score represents an observation below the mean."],
    ["The first quartile, Q1, corresponds approximately to the:", ["10th percentile", "50th percentile", "75th percentile", "25th percentile"], 3, "Q1 is the 25th percentile."],
    ["The third quartile, Q3, corresponds approximately to the:", ["75th percentile", "25th percentile", "10th percentile", "50th percentile"], 0, "Q3 is the 75th percentile."],
    ["The 90th percentile indicates that approximately:", ["90% of observations are above it", "10% of observations are below it", "90% of observations are at or below it", "All observations are equal to it"], 2, "The 90th percentile is the value at or below which approximately 90% of observations fall."],
    ["Deciles divide an ordered dataset into:", ["Four equal parts", "Ten equal parts", "One hundred equal parts", "Two equal parts"], 1, "Deciles divide ordered data into ten equal parts."],
    ["The fifth decile is equivalent to the:", ["First quartile", "Third quartile", "Mode", "Median"], 3, "The fifth decile is the 50th percentile, which is the median."],
    ["A boxplot is constructed using the:", ["Five-number summary", "Mean and standard deviation only", "Class width only", "Frequency total only"], 0, "A boxplot is based on the minimum, Q1, median, Q3 and maximum, with conventions for displaying outliers."],
    ["Which of the following is part of the five-number summary?", ["Sample size", "Variance", "Third quartile", "Coefficient of variation"], 2, "The five-number summary includes the minimum, first quartile, median, third quartile and maximum."],
    ["In a boxplot, the line inside the box usually represents the:", ["Mean", "Median", "Range", "Standard deviation"], 1, "The line inside the box marks the median."],
    ["A boxplot is particularly useful for comparing:", ["Only nominal categories", "Only sample sizes", "Only arithmetic means", "Distributions and spread across groups"], 3, "Boxplots help compare centres, spread and potential outliers across datasets."],
  ],

  // QUESTIONS 91–100: RELATIONSHIPS AND TIME SERIES
  [
    ["A scatter plot is mainly used to examine:", ["The relationship between two quantitative variables", "The frequency of one category only", "The median of one variable", "The total population size"], 0, "A scatter plot displays paired observations to help examine relationships between two quantitative variables."],
    ["Correlation describes the:", ["Number of classes in a frequency table", "Difference between the maximum and minimum", "Direction and strength of association between variables", "Total number of observations"], 2, "Correlation describes the direction and strength of association between two variables."],
    ["A positive correlation means that:", ["One variable always remains constant", "Both variables tend to increase together", "One variable must be categorical", "Both variables always decrease together"], 1, "Positive correlation means higher values of one variable tend to be associated with higher values of the other."],
    ["A negative correlation means that:", ["Both variables must increase together", "There is no relationship at all", "Both variables are identical", "As one variable increases, the other tends to decrease"], 3, "Negative correlation describes an inverse association between variables."],
    ["A correlation close to zero generally indicates:", ["Little or no linear association", "A perfect positive relationship", "A perfect negative relationship", "That both variables are equal"], 0, "A correlation near zero indicates little or no linear association, although a nonlinear relationship may still exist."],
    ["A time series is a set of observations recorded:", ["Only in alphabetical order", "Without dates or times", "Over successive points in time", "Only from one individual"], 2, "Time series data consists of observations recorded over time."],
    ["The long-term general movement in a time series is called:", ["Seasonal variation", "Trend", "Random error", "Class frequency"], 1, "A trend is the general long-term direction of movement in a time series."],
    ["Seasonal variation refers to:", ["Changes caused only by random sampling", "The overall population size", "A permanent change in the measurement scale", "Regular patterns that repeat within a particular period"], 3, "Seasonal variation consists of recurring patterns within a period, such as months or quarters."],
    ["A pie chart sector representing 25% of the observations has an angle of:", ["90 degrees", "45 degrees", "120 degrees", "180 degrees"], 0, "Sector angle = 25/100 × 360° = 90°."],
    ["The sum of all frequencies in a frequency distribution equals:", ["The class width", "The number of classes squared", "The total number of observations", "The standard deviation"], 2, "Adding all class frequencies gives the total number of observations."],
  ],
];

const courseQuestions = questionGroups.flat().map(
  ([question, options, answer, explanation]) => ({
    question,
    options,
    answer,
    explanation,
  })
);

export default courseQuestions;