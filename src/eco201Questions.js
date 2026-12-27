
const eco201Questions = [
  // SECTION 1: INTRODUCTION TO MICROECONOMICS
  ["Microeconomics is primarily concerned with the study of:", ["The economy as a whole", "Individual economic units", "International trade only", "National income"], 1, "Microeconomics studies individual consumers, firms and specific markets."],
  ["Which of the following is a major subject of microeconomics?", ["Inflation in the entire economy", "National unemployment", "Consumer behaviour", "National economic growth"], 2, "Consumer behaviour is a central area of microeconomic analysis."],
  ["The basic economic problem arises because:", ["Resources are unlimited", "Human wants are limited", "Resources are scarce relative to wants", "All goods are free"], 2, "Scarcity exists because resources are limited while human wants are numerous."],
  ["Opportunity cost refers to:", ["The money spent on a product", "The next best alternative forgone", "The total cost of production", "The selling price of a good"], 1, "Opportunity cost is the value of the next best alternative sacrificed."],
  ["Which of the following is a factor of production?", ["Money", "Advertising", "Entrepreneurship", "Consumer demand"], 2, "Entrepreneurship is a factor of production that organises other resources and bears business risks."],
  ["The reward for the use of land is:", ["Wages", "Interest", "Profit", "Rent"], 3, "Rent is the traditional reward for land."],
  ["The reward for labour is:", ["Wages", "Rent", "Interest", "Dividends"], 0, "Labour receives wages or salaries for its services."],
  ["Capital as a factor of production includes:", ["Only cash in a bank", "Machines and productive equipment", "Natural forests only", "Human desires"], 1, "Capital includes man-made resources used to produce goods and services."],
  ["The reward for entrepreneurship is:", ["Rent", "Wages", "Profit", "Interest"], 2, "Profit is the reward associated with entrepreneurial activity."],
  ["A rational consumer is generally assumed to seek:", ["Maximum satisfaction from available resources", "The highest possible expenditure", "Minimum consumption", "Unlimited income"], 0, "Consumer rationality assumes that individuals try to maximise satisfaction subject to constraints."],

  // SECTION 2: DEMAND
  ["Demand refers to the quantity of a commodity consumers are willing and able to:", ["Produce at any price", "Purchase at different prices", "Supply to the market", "Store indefinitely"], 1, "Demand requires both willingness and ability to purchase."],
  ["The law of demand states that, other things being equal:", ["Price and quantity demanded move in the same direction", "Demand is always constant", "Price and quantity demanded move in opposite directions", "Supply determines all prices"], 2, "A higher price generally leads to a lower quantity demanded, and vice versa."],
  ["A demand schedule is:", ["A list of production costs", "A table showing prices and quantities demanded", "A record of government revenue", "A list of consumer incomes"], 1, "A demand schedule shows the relationship between price and quantity demanded."],
  ["A demand curve normally slopes:", ["Downward from left to right", "Upward from left to right", "Vertically", "Horizontally"], 0, "The downward slope illustrates the inverse relationship between price and quantity demanded."],
  ["A change in the price of a commodity causes:", ["A shift of the entire demand curve", "A movement along the demand curve", "A change in consumer taste", "A change in population"], 1, "A change in the commodity's own price causes a movement along its demand curve."],
  ["An increase in consumer income will usually increase demand for:", ["Inferior goods", "Free goods", "Normal goods", "Goods with no utility"], 2, "Demand for normal goods generally rises when consumer income increases."],
  ["An inferior good is one whose demand generally:", ["Falls when consumer income rises", "Rises when consumer income rises", "Never changes", "Is independent of income"], 0, "Consumers may buy less of an inferior good as their income improves."],
  ["Goods that can be used in place of each other are called:", ["Complementary goods", "Substitute goods", "Public goods", "Capital goods"], 1, "Substitute goods satisfy similar wants and can replace one another."],
  ["Tea and sugar are commonly regarded as:", ["Substitute goods", "Independent goods", "Complementary goods", "Inferior factors"], 2, "Complementary goods are often consumed together."],
  ["An increase in the price of a substitute good will generally:", ["Reduce demand for the commodity", "Increase demand for the commodity", "Eliminate supply", "Leave all demand unchanged"], 1, "Consumers may switch to the relatively cheaper substitute."],

  // SECTION 3: SUPPLY
  ["Supply refers to the quantity producers are willing and able to:", ["Buy at different prices", "Consume over time", "Offer for sale at different prices", "Import without payment"], 2, "Supply represents quantities producers are prepared and able to sell."],
  ["The law of supply states that, other things being equal:", ["Price and quantity supplied move in the same direction", "Price and supply always move in opposite directions", "Supply is unrelated to price", "Quantity supplied never changes"], 0, "Producers generally offer more for sale when prices rise."],
  ["A normal supply curve slopes:", ["Downward from left to right", "Upward from left to right", "From right to left vertically", "Horizontally in every case"], 1, "The upward slope illustrates the positive relationship between price and quantity supplied."],
  ["A supply schedule shows the relationship between:", ["Income and consumption", "Price and quantity supplied", "Population and demand", "Utility and satisfaction"], 1, "A supply schedule records quantities offered at different prices."],
  ["An improvement in production technology will usually:", ["Decrease supply", "Increase supply", "Eliminate demand", "Increase production costs automatically"], 1, "Better technology can reduce costs and enable producers to supply more."],
  ["An increase in the cost of raw materials will generally:", ["Increase supply", "Decrease supply", "Increase demand automatically", "Make production costless"], 1, "Higher input costs can make production less profitable and reduce supply."],
  ["A subsidy given to producers may:", ["Increase production costs", "Reduce supply", "Encourage greater supply", "Eliminate competition"], 2, "A subsidy lowers producers' effective costs and may encourage more production."],
  ["A tax imposed on producers generally tends to:", ["Increase supply", "Reduce supply", "Increase consumer income", "Remove scarcity"], 1, "A production tax can raise costs and discourage supply."],
  ["A movement along a supply curve is caused by a change in:", ["The commodity's own price", "Technology", "Production taxes", "The number of producers"], 0, "A change in the good's own price causes a movement along the supply curve."],
  ["An increase in the number of firms in an industry will normally:", ["Reduce market supply", "Increase market supply", "Eliminate market demand", "Reduce consumer income"], 1, "More firms generally increase the total quantity supplied to the market."],

  // SECTION 4: MARKET EQUILIBRIUM
  ["Market equilibrium occurs where:", ["Demand is greater than supply", "Supply is greater than demand", "Quantity demanded equals quantity supplied", "Prices are fixed by consumers"], 2, "Equilibrium is established where the quantity buyers want equals the quantity sellers offer."],
  ["The equilibrium price is also known as the:", ["Scarcity price", "Market-clearing price", "Maximum price", "Minimum wage"], 1, "At the market-clearing price, there is neither excess demand nor excess supply."],
  ["A shortage occurs when:", ["Quantity supplied exceeds quantity demanded", "Quantity demanded exceeds quantity supplied", "Demand equals supply", "All goods are free"], 1, "A shortage is excess demand at the prevailing price."],
  ["A surplus occurs when:", ["Quantity supplied exceeds quantity demanded", "Quantity demanded exceeds quantity supplied", "Supply is zero", "Demand is unlimited"], 0, "A surplus occurs when sellers offer more than buyers wish to purchase."],
  ["If market price is below equilibrium price, the market will generally experience:", ["A surplus", "A shortage", "No demand", "Excess supply"], 1, "At a price below equilibrium, quantity demanded normally exceeds quantity supplied."],
  ["If market price is above equilibrium price, the market will generally experience:", ["A shortage", "Excess demand", "A surplus", "Zero production"], 2, "At a price above equilibrium, quantity supplied normally exceeds quantity demanded."],
  ["When demand increases while supply remains unchanged, equilibrium price generally:", ["Falls", "Rises", "Becomes zero", "Remains permanently fixed"], 1, "An increase in demand tends to raise both equilibrium price and quantity."],
  ["When supply increases while demand remains unchanged, equilibrium price generally:", ["Rises", "Falls", "Must double", "Becomes negative"], 1, "An increase in supply tends to reduce equilibrium price and increase equilibrium quantity."],
  ["A price ceiling is a government-imposed:", ["Minimum legal price", "Maximum legal price", "Production target", "Import quota"], 1, "A price ceiling prevents prices from rising above a legally specified level."],
  ["A binding price floor is set:", ["Below equilibrium price", "At zero price", "Above equilibrium price", "Only in foreign markets"], 2, "A price floor above equilibrium prevents the market price from falling to equilibrium."],

  // SECTION 5: ELASTICITY OF DEMAND
  ["Price elasticity of demand measures the responsiveness of quantity demanded to a change in:", ["Consumer age", "Price", "Technology", "Population only"], 1, "Price elasticity measures how strongly quantity demanded responds to price changes."],
  ["The formula for price elasticity of demand is:", ["Percentage change in price divided by percentage change in income", "Percentage change in quantity demanded divided by percentage change in price", "Total cost divided by total revenue", "Quantity supplied divided by quantity demanded"], 1, "Price elasticity of demand is the percentage change in quantity demanded divided by the percentage change in price."],
  ["Demand is said to be elastic when its absolute price elasticity is:", ["Equal to zero", "Less than one", "Greater than one", "Exactly one"], 2, "Elastic demand means quantity demanded changes proportionately more than price."],
  ["Demand is inelastic when the absolute value of price elasticity is:", ["Less than one", "Greater than two", "Exactly five", "Unlimited"], 0, "Inelastic demand means quantity demanded changes proportionately less than price."],
  ["Unitary elastic demand occurs when elasticity is:", ["Zero", "One", "Greater than ten", "Negative infinity"], 1, "Unitary elasticity means the percentage change in quantity demanded equals the percentage change in price in absolute terms."],
  ["Perfectly inelastic demand is represented by a:", ["Horizontal demand curve", "Vertical demand curve", "Downward-sloping supply curve", "U-shaped cost curve"], 1, "With perfectly inelastic demand, quantity demanded remains unchanged at every price."],
  ["Perfectly elastic demand is represented by a:", ["Vertical curve", "Circular curve", "Horizontal curve", "Backward-bending curve"], 2, "Perfectly elastic demand is represented by a horizontal demand curve."],
  ["Demand for essential medicines is often relatively:", ["Elastic", "Inelastic", "Perfectly elastic", "Non-existent"], 1, "Consumers may continue purchasing essential medicines despite price increases."],
  ["The availability of close substitutes generally makes demand:", ["More elastic", "More inelastic", "Perfectly fixed", "Completely unrelated to price"], 0, "Consumers can switch to substitutes when a product becomes more expensive."],
  ["If demand is elastic, a reduction in price will generally:", ["Reduce total revenue", "Increase total revenue", "Leave revenue unchanged", "Eliminate sales"], 1, "With elastic demand, the percentage increase in quantity sold exceeds the percentage decrease in price."],

  // SECTION 6: INCOME AND CROSS ELASTICITY
  ["Income elasticity of demand measures the responsiveness of demand to changes in:", ["Production technology", "Consumer income", "Interest rates only", "The number of sellers"], 1, "Income elasticity measures how quantity demanded responds to income changes."],
  ["For a normal good, income elasticity of demand is generally:", ["Positive", "Negative", "Always zero", "Undefined"], 0, "Demand for normal goods tends to increase as income rises."],
  ["For an inferior good, income elasticity of demand is generally:", ["Positive", "Negative", "Exactly one", "Infinite"], 1, "Demand for inferior goods tends to decrease as income rises."],
  ["Cross elasticity of demand measures the response of demand for one good to a change in:", ["Its own production", "The price of another good", "Its advertising budget only", "The producer's age"], 1, "Cross elasticity examines how the price of one product affects demand for another."],
  ["The cross elasticity of demand for substitute goods is generally:", ["Negative", "Positive", "Always zero", "Undefined"], 1, "An increase in the price of one substitute tends to raise demand for the other."],
  ["The cross elasticity of demand for complementary goods is generally:", ["Positive", "Negative", "Always one", "Infinite"], 1, "An increase in the price of one complementary good tends to reduce demand for the other."],
  ["If the price of coffee rises and demand for tea increases, the goods are likely to be:", ["Complements", "Substitutes", "Public goods", "Inferior factors"], 1, "Consumers may switch from coffee to tea when coffee becomes more expensive."],
  ["If the price of printers rises and demand for printer ink falls, printers and ink are likely to be:", ["Substitutes", "Complements", "Unrelated goods", "Free goods"], 1, "Printers and ink are commonly used together, so they are complementary goods."],
  ["A luxury good may have income elasticity of demand:", ["Greater than one", "Less than zero", "Always zero", "Exactly negative one"], 0, "Demand for luxury goods often rises more than proportionately as income increases."],
  ["The main purpose of elasticity analysis is to measure:", ["Responsiveness between economic variables", "The total population of a country", "The number of government ministries", "The age of production equipment"], 0, "Elasticity quantifies the responsiveness of one variable to changes in another."],

  // SECTION 7: UTILITY AND CONSUMER BEHAVIOUR
  ["Utility in economics refers to the:", ["Cost of producing a commodity", "Satisfaction derived from consuming a good", "Price paid to government", "Number of producers"], 1, "Utility represents the satisfaction or benefit a consumer obtains from consumption."],
  ["Total utility is:", ["The additional satisfaction from one extra unit", "The total satisfaction from all units consumed", "The market price of a good", "The cost of production"], 1, "Total utility is the overall satisfaction obtained from consuming a quantity of a commodity."],
  ["Marginal utility is the:", ["Total amount spent on a good", "Additional satisfaction from consuming one more unit", "Average market price", "Total quantity produced"], 1, "Marginal utility measures the extra satisfaction from an additional unit consumed."],
  ["The law of diminishing marginal utility states that, as consumption increases:", ["Marginal utility eventually declines", "Total utility must immediately become negative", "Price always increases", "Income automatically falls"], 0, "Additional units of a good generally provide progressively less extra satisfaction."],
  ["When marginal utility is positive, total utility generally:", ["Falls", "Rises", "Becomes zero", "Remains unchanged in every case"], 1, "Positive marginal utility adds to total utility."],
  ["When marginal utility is zero, total utility is generally at its:", ["Minimum", "Maximum", "Negative value", "Production cost"], 1, "Total utility reaches its maximum when marginal utility becomes zero under the standard utility framework."],
  ["Consumer equilibrium under the cardinal utility approach is associated with:", ["Equal marginal utility per unit of money spent across goods", "Equal prices for all goods", "Zero consumer income", "Unlimited consumption"], 0, "A consumer maximises utility when marginal utility per unit of expenditure is equalised across goods."],
  ["The budget constraint shows the combinations of goods a consumer can purchase with:", ["Available income and given prices", "Unlimited resources", "Government revenue", "The firm's total output"], 0, "The budget constraint reflects the consumer's income and the prices of available goods."],
  ["An indifference curve represents combinations of goods that provide:", ["Different levels of satisfaction", "Equal satisfaction", "Equal production costs", "Equal market prices"], 1, "Every point on a particular indifference curve gives the consumer the same level of satisfaction."],
  ["A typical indifference curve is:", ["Upward sloping", "Downward sloping", "Vertical only", "A straight horizontal line"], 1, "For two desirable goods, more of one requires less of the other to maintain the same satisfaction."],

  // SECTION 8: PRODUCTION THEORY
  ["Production is the process of:", ["Creating or adding utility to goods and services", "Destroying all resources", "Reducing consumer income", "Fixing market prices"], 0, "Production creates or increases the usefulness of goods and services."],
  ["A production function expresses the relationship between:", ["Inputs and output", "Price and inflation", "Income and taxation", "Demand and population"], 0, "A production function describes how inputs are transformed into output."],
  ["In the short run, at least one factor of production is:", ["Variable without limit", "Fixed", "Always absent", "Completely free"], 1, "The short run is a period in which at least one input cannot be varied."],
  ["In the long run:", ["All factors of production can be varied", "All factors are permanently fixed", "Production must stop", "Only labour can be changed"], 0, "In the long run, firms can adjust all factors of production."],
  ["Total product refers to:", ["Output produced by all units of a variable input", "Output per worker", "Extra output from one worker", "Total sales revenue"], 0, "Total product is the total output obtained from a given combination of inputs."],
  ["Average product of labour is calculated by dividing:", ["Total output by the quantity of labour", "Total cost by total revenue", "Wages by profit", "Marginal product by price"], 0, "Average product equals total output divided by the number of labour units employed."],
  ["Marginal product is the:", ["Total cost of all inputs", "Change in total output from using one additional unit of an input", "Average selling price", "Total quantity of labour"], 1, "Marginal product measures the additional output resulting from an additional unit of input."],
  ["The law of diminishing marginal returns applies when:", ["More units of a variable input are added to fixed inputs", "All inputs are increased proportionately", "No input is used", "Output is always constant"], 0, "With some inputs fixed, additional units of a variable input eventually produce smaller additions to output."],
  ["Division of labour means:", ["Workers specialise in particular tasks", "Workers perform every task alone", "Production is stopped", "All workers receive identical training"], 0, "Division of labour divides production into specialised tasks."],
  ["Specialisation can increase productivity because it:", ["Encourages workers to develop efficiency in particular tasks", "Eliminates the need for tools", "Makes all resources unlimited", "Prevents exchange"], 0, "Specialisation allows workers to concentrate on tasks they perform efficiently."],

  // SECTION 9: COST AND REVENUE
  ["Fixed costs are costs that:", ["Change directly with every unit produced", "Remain constant in total over a relevant output range in the short run", "Are always zero", "Only occur in the long run"], 1, "Fixed costs do not vary with output within the relevant short-run range."],
  ["Which of the following is an example of a fixed cost?", ["Raw materials", "Piece-rate wages", "Factory rent", "Packaging per unit"], 2, "Factory rent normally remains payable regardless of the current level of output."],
  ["Variable costs are costs that:", ["Change with the level of output", "Never change", "Are unrelated to production", "Are always paid once"], 0, "Variable costs rise or fall as production changes."],
  ["Total cost is the sum of:", ["Fixed cost and variable cost", "Average revenue and profit", "Price and quantity", "Rent and interest only"], 0, "Total cost equals total fixed cost plus total variable cost."],
  ["Average cost is calculated by dividing:", ["Total cost by total output", "Total revenue by total cost", "Fixed cost by price", "Profit by wages"], 0, "Average cost is the cost per unit of output."],
  ["Marginal cost is the:", ["Cost of all existing machinery", "Additional cost of producing one more unit", "Average selling price", "Total fixed cost"], 1, "Marginal cost measures the increase in total cost caused by additional production."],
  ["Total revenue is calculated as:", ["Price multiplied by quantity sold", "Total cost minus fixed cost", "Profit divided by output", "Wages plus rent"], 0, "Total revenue equals the selling price per unit multiplied by the quantity sold."],
  ["Average revenue is equal to:", ["Total revenue divided by quantity sold", "Total cost divided by profit", "Fixed cost plus variable cost", "Marginal cost multiplied by output"], 0, "Average revenue is revenue per unit sold."],
  ["Profit is calculated as:", ["Total cost minus total revenue", "Total revenue minus total cost", "Fixed cost plus output", "Price divided by quantity"], 1, "Profit is the excess of total revenue over total cost."],
  ["A firm breaks even when:", ["Total revenue equals total cost", "Total revenue is zero", "Variable cost is zero", "Marginal revenue is negative"], 0, "At the break-even point, the firm earns neither economic profit nor economic loss."],

  // SECTION 10: MARKET STRUCTURES
  ["A perfectly competitive market is characterised by:", ["Many buyers and sellers", "One seller only", "Government ownership of every firm", "Complete absence of buyers"], 0, "Perfect competition assumes many buyers and sellers, among other conditions."],
  ["Under perfect competition, an individual firm is generally a:", ["Price maker", "Price taker", "Monopoly regulator", "Government agency"], 1, "A competitive firm accepts the market price because it cannot independently influence it."],
  ["A monopoly is a market structure with:", ["Many small sellers", "Two competing sellers only", "A single seller with no close substitute", "Unlimited competing producers"], 2, "A monopoly is characterised by one dominant seller and significant barriers to entry."],
  ["A major barrier to entry in a monopoly may be:", ["Free access to all resources", "Legal protection through patents", "Perfect information", "Many competing firms"], 1, "Patents can legally restrict other firms from producing a protected invention."],
  ["Oligopoly is a market structure dominated by:", ["One buyer", "A few large firms", "Many tiny firms with no influence", "Only government departments"], 1, "Oligopoly involves a small number of firms whose decisions affect one another."],
  ["Monopolistic competition is characterised by:", ["One seller only", "Many firms selling differentiated products", "Identical products with no branding", "No freedom of entry"], 1, "Firms compete through differentiated products, branding and other non-price factors."],
  ["Product differentiation means:", ["Making products appear or function differently from competitors' products", "Producing only one unit", "Removing all product features", "Selling every product at zero price"], 0, "Product differentiation distinguishes a firm's product from competing alternatives."],
  ["A cartel is an agreement among firms to:", ["Increase consumer competition", "Coordinate activities such as prices or output", "Eliminate all production costs", "Provide unlimited free goods"], 1, "Cartels coordinate business decisions to influence market outcomes, often by restricting competition."],
  ["Non-price competition may involve:", ["Advertising and product quality", "Only reducing wages", "Closing every outlet", "Eliminating product information"], 0, "Firms use advertising, branding, service and quality to compete without changing prices."],
  ["The main objective of a profit-maximising firm is to:", ["Maximise the difference between total revenue and total cost", "Maximise costs", "Minimise all sales", "Employ workers without producing"], 0, "Profit maximisation involves choosing output to maximise total revenue minus total cost."]
];

const courseQuestions = eco201Questions.map(
  ([question, options, answer, explanation]) => ({
    question,
    options,
    answer,
    explanation
  })
);

export default courseQuestions;
