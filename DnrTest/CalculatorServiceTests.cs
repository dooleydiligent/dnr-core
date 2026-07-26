using Xunit;
using CalculatorNameSpace;

namespace DnrTest
{
    public class CalculatorServiceTests
    {
        [Fact]
        public void Add_ReturnsCorrectSum()
        {
            var service = new CalculatorService();
            var result = service.Add(7, 3);
            Assert.Equal(10, result);
        }

        [Fact]
        public void Subtract_ReturnsCorrectDifference()
        {
            var service = new CalculatorService();
            var result = service.Subtract(10, 4);
            Assert.Equal(6, result);
        }
    }
}
