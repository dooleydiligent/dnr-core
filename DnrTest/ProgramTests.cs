using System;
using Microsoft.AspNetCore.Hosting;
using Moq;
using Xunit;

namespace DnrTest
{
  public class ProgramTests
  {
    [Fact]
    public void itShouldInstantiate()
    {
      var program = new DnrCore.Program();
      Assert.NotNull(program);
    }
  }
}
